import type {
  AnalysisResult,
  MoodLabel,
  RiskLevel,
  StressTrigger,
} from "./types";

const TRIGGER_PATTERNS: Array<{ trigger: StressTrigger; patterns: RegExp[] }> =
  [
    {
      trigger: "exam_anxiety",
      patterns: [/exam/i, /test/i, /anxiety/i, /panic/i],
    },
    {
      trigger: "family_pressure",
      patterns: [/family/i, /parents?/i, /pressure/i, /compare/i],
    },
    {
      trigger: "fear_of_failure",
      patterns: [/fail/i, /failure/i, /scared/i, /worried/i],
    },
    {
      trigger: "lack_of_preparation",
      patterns: [/unprepared/i, /behind/i, /syllabus/i, /revise/i],
    },
    {
      trigger: "time_management",
      patterns: [/time/i, /schedule/i, /late/i, /manage/i],
    },
    {
      trigger: "burnout",
      patterns: [/burnout/i, /exhausted/i, /tired/i, /drained/i],
    },
  ];

export function inferMoodScore(mood: MoodLabel): number {
  switch (mood) {
    case "very_happy":
      return 90;
    case "happy":
      return 78;
    case "neutral":
      return 62;
    case "sad":
      return 45;
    case "very_sad":
      return 28;
    case "anxious":
      return 35;
    case "stressed":
      return 32;
  }
}

export function detectStressTriggers(text: string): StressTrigger[] {
  const hits = new Set<StressTrigger>();
  for (const entry of TRIGGER_PATTERNS) {
    if (entry.patterns.some((pattern) => pattern.test(text)))
      hits.add(entry.trigger);
  }
  return [...hits];
}

export function getRiskLevel(score: number): RiskLevel {
  if (score >= 85) return "critical";
  if (score >= 65) return "high";
  if (score >= 40) return "moderate";
  return "low";
}

export function analyzeJournalEntry(input: {
  content: string;
  mood: MoodLabel;
  history: string[];
}): AnalysisResult {
  const triggers = detectStressTriggers(input.content);
  const moodScore = inferMoodScore(input.mood);
  const lowered = input.content.toLowerCase();
  const stressSignals = [
    /overwhelmed/.test(lowered),
    /can't/.test(lowered),
    /difficult/.test(lowered),
    /pressure/.test(lowered),
    /tired/.test(lowered),
  ].filter(Boolean).length;

  const stressScore = Math.min(
    100,
    Math.round(100 - moodScore + triggers.length * 8 + stressSignals * 7),
  );
  const burnoutScore = Math.min(
    100,
    Math.round(
      (stressScore +
        (input.history.length > 5 ? 12 : 0) +
        (triggers.includes("burnout") ? 18 : 0)) /
        1.2,
    ),
  );
  const sentimentScore = Math.max(
    0,
    Math.min(100, moodScore - stressSignals * 5 + 10),
  );
  const riskLevel = getRiskLevel(Math.max(stressScore, burnoutScore));

  const copingActions = [
    "Take a 5-minute reset breath and return to one small task.",
    "Break the next study block into a single, clear goal.",
    "Drink water and step away from screens for a short reset.",
    "If pressure feels heavy, message a trusted person today.",
  ];

  return {
    emotion: input.mood.replace(/_/g, " "),
    sentimentScore,
    stressScore,
    burnoutScore,
    riskLevel,
    triggers,
    summary: triggers.length
      ? "Recurring exam-related stress signals detected. The pattern suggests a mix of pressure, fatigue, and confidence strain."
      : "No strong recurring stress trigger detected in this entry.",
    copingActions,
  };
}
