import { NextResponse, connection } from "next/server";

/** Lets the UI show an honest "not connected" state. Never returns the key. */
export async function GET() {
  await connection();
  return NextResponse.json({ configured: Boolean(process.env.NVIDIA_API_KEY) });
}
