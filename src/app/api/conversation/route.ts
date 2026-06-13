import { NextResponse } from "next/server";
import { callGemini } from "../../../lib/gemini";
import { buildCoachPrompt } from "../../../features/ai";
import { z } from "zod";

const BodySchema = z.object({
  message: z.string().min(1),
  context: z.string().default("Exam prep stress support"),
});

export async function POST(req: Request) {
  try {
    const body = BodySchema.parse(await req.json());
    const prompt = buildCoachPrompt({
      stressContext: body.context,
      goal: body.message,
    });
    const response = await callGemini(prompt, { temperature: 0.35 });
    return NextResponse.json({ reply: response.text });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
