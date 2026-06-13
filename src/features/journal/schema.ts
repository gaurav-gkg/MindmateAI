import { z } from "zod";

export const JournalEntrySchema = z.object({
  content: z.string().min(1).max(5000),
  mood: z.enum([
    "very_happy",
    "happy",
    "neutral",
    "sad",
    "very_sad",
    "anxious",
    "stressed",
  ]),
  createdAt: z.string().optional(),
});

export type JournalEntry = z.infer<typeof JournalEntrySchema>;
