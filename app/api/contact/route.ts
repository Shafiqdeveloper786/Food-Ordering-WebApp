import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Contact from "@/models/Contact";
import { sendContactInquiryEmail } from "@/lib/email";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject must be at least 2 characters").default("General Inquiry"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validation.data;

    // Connect to database
    try {
      await connectToDatabase();
    } catch (dbErr: any) {
      console.error("[contact] Database connection failed:", dbErr.message);
      return NextResponse.json(
        { success: false, error: "Database connection failed. Please try again later." },
        { status: 503 }
      );
    }

    // Save contact inquiry to database
    const contactDoc = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    // Send email notification to admin asynchronously (non-blocking)
    sendContactInquiryEmail({ name, email, subject, message }).catch((mailErr) => {
      console.error("❌ Failed to forward contact email async:", mailErr.message);
    });

    return NextResponse.json(
      { success: true, data: contactDoc },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[contact] Unexpected error:", error.message);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
