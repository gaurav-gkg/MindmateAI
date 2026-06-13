import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "MindMate AI",
    timestamp: new Date().toISOString(),
  });
}
