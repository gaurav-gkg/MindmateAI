import type { MoodLabel } from "./types";

export function buildJournalAnalysisPrompt(input: {
  content: string;
  mood: MoodLabel;
  journalHistory: string[];
}) {
  return `You are MindMate AI, a mental wellness assistant for students preparing for competitive exams.
Analyze the journal entry for emotional wellbeing, hidden stress triggers, and burnout risk.
Return concise JSON with keys: emotion, sentimentScore, stressScore, burnoutScore, riskLevel, triggers, summary, copingActions.

Current mood: ${input.mood}
Entry: ${input.content}

Recent history:
${input.journalHistory.map((item, index) => `${index + 1}. ${item}`).join("\n") || "No prior history."}

Focus on exam anxiety, family pressure, fear of failure, lack of preparation, time management, burnout, low motivation, and self-doubt.
Do not mention policies or internal reasoning.`;
}

export function buildCoachPrompt(input: {
  name?: string;
  stressContext: string;
  goal: string;
}) {
  return `You are MindMate AI, a calm, trustworthy wellness coach.
Context: ${input.stressContext}
Goal: ${input.goal}
User name: ${input.name ?? "student"}
Respond with empathetic, actionable guidance in 5 short bullet points, emphasizing coping strategies, study motivation, focus, and emotional support.`;
}

export function buildWellnessPlanPrompt(input: {
  burnoutScore: number;
  moodTrend: string;
  stressTrend: string;
}) {
  return `Create a personalized daily wellness plan for a student.
Burnout score: ${input.burnoutScore}
Mood trend: ${input.moodTrend}
Stress trend: ${input.stressTrend}
Return JSON with keys: studySchedule, breakSchedule, breathingExercises, meditation, sleepPlan, reminders.`;
}

export function buildCrisisPrompt(input: { content: string }) {
  return `Detect whether the following journal text includes crisis, self-harm, suicidal, or severe distress signals.
Text: ${input.content}
Return JSON with keys: crisisDetected (boolean), severity (low|moderate|high|critical), explanation, safeResponse, resources (array of strings). Only return crisis support content; never include harmful instructions.`;
}
