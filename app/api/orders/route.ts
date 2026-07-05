import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import { sendOrderConfirmationEmail } from "@/lib/email";
import { z } from "zod";

const orderItemSchema = z.object({
  itemId: z.string(),
  name: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().positive(),
  option: z.string().optional(),
});

const createOrderSchema = z.object({
  items: z.array(orderItemSchema).min(1, "Order must have at least one item"),
  deliveryAddress: z.string().min(5, "Delivery address must be at least 5 characters"),
  phoneNumber: z.string().regex(/^\+?[0-9\s\-()]{10,20}$/, "Invalid phone number format. Must be 10-20 digits."),
  paymentMethod: z.string().default("COD"),
});

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session || !session.user || !session.user.id) {
      return NextResponse.json(
        { success: false, error: "You must be logged in to place an order." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const validation = createOrderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const { items, deliveryAddress, phoneNumber, paymentMethod } = validation.data;

    const totalAmount = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const estimatedDeliveryMinutes = 30 + totalItemsCount * 3;

    await connectToDatabase();

    const order = await Order.create({
      userId: session.user.id,
      items,
      totalAmount,
      deliveryAddress,
      phoneNumber,
      paymentMethod,
      estimatedDeliveryMinutes,
      status: "Pending",
    });

    // Send confirmation email asynchronously (do NOT await it to keep flow fast and non-blocking)
    if (session.user.email) {
      sendOrderConfirmationEmail(session.user.email, order).catch((mailErr) => {
        console.error("❌ Failed to send confirmation email async:", mailErr.message);
      });
    }

    return NextResponse.json(
      { success: true, data: order },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "An error occurred while creating your order." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await auth();
    if (!session || !session.user || !session.user.id) {
      return NextResponse.json(
        { success: false, error: "You must be logged in to view your orders." },
        { status: 401 }
      );
    }

    await connectToDatabase();

    // Fetch user orders, sorting newest first
    const orders = await Order.find({ userId: session.user.id }).sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, data: orders }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "An error occurred while fetching your orders." },
      { status: 500 }
    );
  }
}
