import { z } from "zod";

export const ReviewQualitySchema = z.union([
  z.enum(["again", "hard", "good", "easy"]),
  z.number().transform((n) => {
    switch (n) {
      case 1: return "again";
      case 2: return "hard";
      case 4: return "good";
      case 5: return "easy";
      default: return "good";
    }
  }),
]);
export type ReviewQuality = "again" | "hard" | "good" | "easy";

export interface ReviewResult {
  interval: number;
  easeFactor: number;
  repetitions: number;
  nextReview: string;
}

export interface SM2Params {
  quality: ReviewQuality;
  interval: number;
  easeFactor: number;
  repetitions: number;
}
