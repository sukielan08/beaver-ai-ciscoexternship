import { NextResponse } from "next/server";
import { cookies } from "next/headers";

/** Demo login bypass when SMTP is unavailable — sets a valid compass-session cookie. */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const role = body.role === "manager" ? "manager" : "corporate";
    const email = typeof body.email === "string" && body.email.includes("@")
      ? body.email
      : "demo@bucees.com";

    const session = Buffer.from(
      JSON.stringify({ email, role, ts: Date.now(), demo: true })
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
      role,
      redirect: "/dashboard",
      demo: true,
    });
  } catch (error) {
    console.error("Demo login error:", error);
    return NextResponse.json({ error: "Demo login failed" }, { status: 500 });
  }
}
