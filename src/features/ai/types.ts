export type MoodLabel =
  | "very_happy"
  | "happy"
  | "neutral"
  | "sad"
  | "very_sad"
  | "anxious"
  | "stressed";

export type StressTrigger =
  | "exam_anxiety"
  | "family_pressure"
  | "fear_of_failure"
  | "lack_of_preparation"
  | "time_management"
  | "burnout";

export type RiskLevel = "low" | "moderate" | "high" | "critical";

export type AnalysisResult = {
  emotion: string;
  sentimentScore: number;
  stressScore: number;
  burnoutScore: number;
  riskLevel: RiskLevel;
  triggers: StressTrigger[];
  summary: string;
  copingActions: string[];
};
