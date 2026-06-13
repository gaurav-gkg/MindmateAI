import { NextResponse } from "next/server";
import { callGemini } from "../../../lib/gemini";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const result = await callGemini(prompt);
    return NextResponse.json({ result });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
