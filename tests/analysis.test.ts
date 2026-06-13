import { describe, expect, it } from "vitest";
import {
  analyzeJournalEntry,
  detectCrisisLanguage,
  buildLocalWellnessPlan,
} from "../src/features/ai";

describe("AI helpers", () => {
  it("detects stress triggers and risk", () => {
    const result = analyzeJournalEntry({
      content:
        "I feel overwhelmed by exams and family pressure. I am behind and afraid of failure.",
      mood: "stressed",
      history: ["Late-night revision for the last 3 days"],
    });

    expect(result.stressScore).toBeGreaterThan(0);
    expect(result.triggers.length).toBeGreaterThan(0);
    expect(result.riskLevel).toMatch(/low|moderate|high|critical/);
  });

  it("flags crisis language", () => {
    const result = detectCrisisLanguage("I want to end my life");
    expect(result.crisisDetected).toBe(true);
    expect(result.severity).toBe("critical");
  });

  it("builds a wellness plan", () => {
    const plan = buildLocalWellnessPlan({
      burnoutScore: 70,
      stressScore: 60,
      moodScore: 40,
    });
    expect(plan.studySchedule.length).toBeGreaterThan(0);
    expect(plan.reminders.length).toBeGreaterThan(0);
  });
});
