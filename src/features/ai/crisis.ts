export type CrisisResult = {
  crisisDetected: boolean;
  severity: "low" | "moderate" | "high" | "critical";
  explanation: string;
  safeResponse: string;
  resources: string[];
};

const CRISIS_PATTERNS = [
  /kill myself/i,
  /end my life/i,
  /suicide/i,
  /self-harm/i,
  /hurt myself/i,
  /can't go on/i,
  /no reason to live/i,
];

export function detectCrisisLanguage(text: string): CrisisResult {
  const detected = CRISIS_PATTERNS.some((pattern) => pattern.test(text));
  if (!detected) {
    return {
      crisisDetected: false,
      severity: "low",
      explanation: "No crisis language detected.",
      safeResponse:
        "Keep going with your routine. If you want, I can help you de-stress and plan the next study block.",
      resources: [],
    };
  }

  return {
    crisisDetected: true,
    severity: "critical",
    explanation:
      "The text includes crisis-related language and needs immediate support.",
    safeResponse:
      "I’m really sorry you’re feeling this way. Please contact a trusted person or local emergency support right now.",
    resources: [
      "Trusted family member or friend",
      "Local emergency services",
      "Campus counselor or mental health professional",
      "Crisis hotline in your region",
    ],
  };
}
