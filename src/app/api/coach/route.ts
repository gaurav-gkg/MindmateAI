import { NextResponse } from "next/server";
import { callGemini } from "../../../lib/gemini";
import { buildCoachPrompt } from "../../../features/ai";
import { z } from "zod";

const BodySchema = z.object({
  name: z.string().optional(),
  stressContext: z.string().min(1),
  goal: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const body = BodySchema.parse(await req.json());
    const prompt = buildCoachPrompt(body);

    let text = "";
    try {
      text = (await callGemini(prompt, { temperature: 0.35 })).text;
    } catch {
      text = `1. Pause and breathe for 60 seconds.\n2. Pick the next smallest study task.\n3. Reduce the scope, not the standard.\n4. Hydrate and move for 2 minutes.\n5. If the pressure feels heavy, reach out to someone you trust.`;
    }

    return NextResponse.json({ text });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
