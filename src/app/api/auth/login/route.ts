import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // Fake login logic (replace with real DB later)
  if (email === "admin@gmail.com" && password === "1234") {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ ok: false, message: "Invalid credentials" }, { status: 401 });
}
