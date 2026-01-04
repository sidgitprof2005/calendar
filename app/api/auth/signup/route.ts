import { NextResponse } from "next/server";
import { users } from "../store";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password required" },
      { status: 400 }
    );
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    return NextResponse.json(
      { error: "User already exists" },
      { status: 400 }
    );
  }

  users.push({ email, password });

  return NextResponse.json({ success: true });
}