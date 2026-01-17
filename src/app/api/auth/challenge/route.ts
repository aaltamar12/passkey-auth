import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST() {
  const challenge = crypto.randomBytes(32).toString("base64url");
  // In production: store in session/Redis with TTL
  return NextResponse.json({ challenge });
}
