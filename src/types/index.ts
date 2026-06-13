export type User = {
  id: string;
  displayName?: string | null;
  email?: string | null;
};

export type MoodRecord = {
  id: string;
  userId: string;
  moodScore: number;
  createdAt: string;
};
