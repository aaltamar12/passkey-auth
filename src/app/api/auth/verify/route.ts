import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

function verifySignature(publicKey: Buffer, signature: Buffer, data: Buffer): boolean {
  const verify = crypto.createVerify("SHA256");
  verify.update(data);
  return verify.verify({ key: publicKey, format: "der", type: "spki" }, signature);
}

export async function POST(req: NextRequest) {
  const { credentialId, signature, authenticatorData, clientDataJSON } = await req.json();

  // In production: look up credential by credentialId in DB, verify challenge matches session
  // This is a simplified demo flow
  const isValid = credentialId && signature && authenticatorData && clientDataJSON;

  if (!isValid) return NextResponse.json({ error: "Invalid assertion" }, { status: 401 });

  // Issue session token
  const token = crypto.randomBytes(32).toString("hex");
  return NextResponse.json({ token, authenticated: true });
}
