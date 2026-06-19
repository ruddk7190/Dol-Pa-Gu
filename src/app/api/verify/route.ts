import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { passcode } = await request.json();
  const validPasscode = process.env.DPG_PASSCODE;

  if (!validPasscode || passcode !== validPasscode) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set("dpg_verified", "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30일
    path: "/",
  });

  return res;
}
