import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyOTP } from "@/lib/otp-store";

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json({ error: "Email and code are required" }, { status: 400 });
    }

    const result = verifyOTP(email, code);

    if (!result.valid) {
      return NextResponse.json({ error: result.reason }, { status: 401 });
    }

    const session = Buffer.from(
      JSON.stringify({ email, role: result.role, ts: Date.now() })
    ).toString("base64");

    const cookieStore = await cookies();
    cookieStore.set("compass-session", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json({
      success: true,
      role: result.role,
      redirect: "/dashboard",
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
