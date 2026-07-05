import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { sendWelcomeEmail } from "@/lib/email";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { name, email, password } = validation.data;

    // Connect with helpful error if DB is unreachable
    try {
      await connectToDatabase();
    } catch (dbErr: any) {
      console.error("[register] DB connection failed:", dbErr.message);
      return NextResponse.json(
        {
          success: false,
          error:
            "Database connection failed. Please check that your IP is whitelisted in MongoDB Atlas (Network Access → Allow 0.0.0.0/0) and try again.",
        },
        { status: 503 }
      );
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          error:
            existingUser.provider && existingUser.provider !== "credentials"
              ? `This email is already registered via ${existingUser.provider}. Please sign in using that method.`
              : "This email is already registered. Please sign in instead.",
        },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      provider: "credentials",
      passwordHash,
      role: "user",
    });

    // Send welcome email asynchronously (non-blocking)
    sendWelcomeEmail(newUser.email, newUser.name || "Customer").catch((mailErr) => {
      console.error("❌ Failed to send welcome email async in register:", mailErr.message);
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: newUser._id.toString(),
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("[register] Unexpected error:", error.message);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}
