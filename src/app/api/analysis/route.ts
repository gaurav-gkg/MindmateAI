import { NextResponse } from "next/server";
import { callGemini } from "../../../lib/gemini";
import {
  analyzeJournalEntry,
  buildJournalAnalysisPrompt,
  buildLocalWellnessPlan,
  detectCrisisLanguage,
} from "../../../features/ai";
import type { MoodLabel } from "../../../features/ai";
import { z } from "zod";

const BodySchema = z.object({
  content: z.string().min(1),
  mood: z.enum([
    "very_happy",
    "happy",
    "neutral",
    "sad",
    "very_sad",
    "anxious",
    "stressed",
  ]),
  history: z.array(z.string()).default([]),
});

export async function POST(req: Request) {
  try {
    const body = BodySchema.parse(await req.json());
    const analysis = analyzeJournalEntry({
      content: body.content,
      mood: body.mood as MoodLabel,
      history: body.history,
    });
    const crisis = detectCrisisLanguage(body.content);
    const wellnessPlan = buildLocalWellnessPlan({
      burnoutScore: analysis.burnoutScore,
      stressScore: analysis.stressScore,
      moodScore: analysis.sentimentScore,
    });

    let aiInsight = analysis.summary;
    try {
      aiInsight = (
        await callGemini(
          buildJournalAnalysisPrompt({
            content: body.content,
            mood: body.mood as MoodLabel,
            journalHistory: body.history,
          }),
          { temperature: 0.25 },
        )
      ).text;
    } catch {
      // keep deterministic fallback when the model is unavailable
    }

    return NextResponse.json({ analysis, crisis, wellnessPlan, aiInsight });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
