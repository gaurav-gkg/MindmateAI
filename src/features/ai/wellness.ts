export type WellnessPlan = {
  studySchedule: string[];
  breakSchedule: string[];
  breathingExercises: string[];
  meditation: string[];
  sleepPlan: string[];
  reminders: string[];
};

export function buildLocalWellnessPlan(input: {
  burnoutScore: number;
  stressScore: number;
  moodScore: number;
}): WellnessPlan {
  const focusIntensity = input.burnoutScore > 70 ? "light" : "deep";
  return {
    studySchedule: [
      `2 x ${focusIntensity} study blocks in the morning`,
      "1 revision block after lunch",
      "1 recap block before dinner",
    ],
    breakSchedule: [
      "5 minutes after each 45-minute block",
      "10 minutes outside after the second block",
      "No screens during the final 30-minute wind-down",
    ],
    breathingExercises: [
      "Box breathing: 4-4-4-4 for 2 minutes",
      "Long exhale breathing: inhale 4, exhale 6",
    ],
    meditation: [
      "3-minute body scan before study",
      "Guided gratitude reflection at night",
    ],
    sleepPlan: [
      "Start wind-down 45 minutes before bed",
      "Keep phone away from pillow area",
      "Target 7.5 to 8.5 hours sleep",
    ],
    reminders: [
      "Log one mood update after lunch",
      "Drink water before each study session",
      "Check posture and shoulders every hour",
    ],
  };
}
