import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get("compass-session")?.value;

  if (!session) {
    return NextResponse.json({ authenticated: false });
  }

  try {
    const data = JSON.parse(Buffer.from(session, "base64").toString());
    return NextResponse.json({
      authenticated: true,
      role: data.role,
      email: data.email,
      demo: Boolean(data.demo),
    });
  } catch {
    return NextResponse.json({ authenticated: false });
  }
}
