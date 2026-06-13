import { NextResponse } from "next/server";
import { buildLocalWellnessPlan } from "../../../features/ai";
import { z } from "zod";

const BodySchema = z.object({
  burnoutScore: z.number().min(0).max(100),
  stressScore: z.number().min(0).max(100),
  moodScore: z.number().min(0).max(100),
});

export async function POST(req: Request) {
  try {
    const body = BodySchema.parse(await req.json());
    const plan = buildLocalWellnessPlan(body);
    return NextResponse.json({ plan });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
