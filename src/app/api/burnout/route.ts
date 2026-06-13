import { NextResponse } from "next/server";
import { z } from "zod";

const BodySchema = z.object({
  moodTrend: z.array(z.number()).min(1),
  stressTrend: z.array(z.number()).min(1),
});

export async function POST(req: Request) {
  try {
    const body = BodySchema.parse(await req.json());
    const avgMood =
      body.moodTrend.reduce((sum, value) => sum + value, 0) /
      body.moodTrend.length;
    const avgStress =
      body.stressTrend.reduce((sum, value) => sum + value, 0) /
      body.stressTrend.length;
    const burnoutProbability = Math.max(
      0,
      Math.min(100, Math.round((100 - avgMood) * 0.55 + avgStress * 0.65)),
    );
    const earlyWarnings =
      burnoutProbability >= 70
        ? ["Low motivation", "Poor recovery", "Rising irritability"]
        : ["Stable energy", "Recovering between study blocks"];

    return NextResponse.json({
      burnoutProbability,
      earlyWarnings,
      recommendations: [
        "Shorten the next study block",
        "Add a real break away from the desk",
        "Prioritize sleep tonight",
      ],
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
