import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import mongoose from "mongoose";

export async function GET() {
  const checks: {
    env: boolean;
    db: boolean;
    dbState: string;
    error?: string;
    tip?: string;
  } = {
    env: !!process.env.MONGODB_URI,
    db: false,
    dbState: "disconnected",
  };

  try {
    await connectToDatabase();
    checks.db = true;
    checks.dbState = mongoose.connection.readyState === 1 ? "connected" : "connecting";
  } catch (err: any) {
    checks.db = false;
    checks.dbState = "error";
    checks.error = err.message;

    if (
      err.message?.includes("querySrv") ||
      err.message?.includes("ECONNREFUSED") ||
      err.message?.includes("Network Access")
    ) {
      checks.tip =
        "Your IP is not whitelisted in MongoDB Atlas. " +
        "Go to: Atlas Dashboard → Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0)";
    }
  }

  const allGood = checks.env && checks.db;

  return NextResponse.json(
    {
      status: allGood ? "ok" : "error",
      timestamp: new Date().toISOString(),
      checks,
    },
    { status: allGood ? 200 : 500 }
  );
}
