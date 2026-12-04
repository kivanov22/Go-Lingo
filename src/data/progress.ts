export type PlanItemId = "lesson" | "conversation" | "words";

type Progress = {
  streak: number;
  xpToday: number;
  dailyXpGoal: number;
  completedPlanItems: PlanItemId[];
};

export type LessonStatus = "completed" | "in-progress" | "not-started";

/**
 * Mock lesson status by position in the unit: the first two lessons are done and the
 * third is in progress. Replace with a store once lesson completion is tracked.
 */
export function getMockLessonStatus(index: number): LessonStatus {
  if (index < 2) return "completed";
  if (index === 2) return "in-progress";
  return "not-started";
}

/** Hardcoded until XP and lesson completion are tracked in a store */
export const mockProgress: Progress = {
  streak: 12,
  xpToday: 15,
  dailyXpGoal: 20,
  completedPlanItems: ["lesson"],
};

export type LessonFeedback = {
  label: string;
  rating: "Excellent" | "Great" | "Good";
};

/** Hardcoded until the AI teacher can score a real session */
export const mockLessonFeedback: LessonFeedback[] = [
  { label: "Speaking", rating: "Excellent" },
  { label: "Pronunciation", rating: "Great" },
  { label: "Grammar", rating: "Good" },
];
