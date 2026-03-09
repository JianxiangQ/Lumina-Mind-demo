import { z } from "zod";

export const FlashcardSchema = z.object({
  id: z.string(),
  userId: z.string(),
  question: z.string().min(1),
  answer: z.string().min(1),
  source: z.enum(["manual", "ai-generated"]),
  tags: z.array(z.string()).default([]),
  difficulty: z.enum(["easy", "medium", "hard"]).default("medium"),
  
  interval: z.number().int().positive().default(1),
  easeFactor: z.number().positive().default(2.5),
  repetitions: z.number().int().nonnegative().default(0),
  nextReview: z.string(),
  lastReview: z.string().optional(),
  
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const CreateFlashcardSchema = FlashcardSchema.omit({
  id: true,
  interval: true,
  easeFactor: true,
  repetitions: true,
  nextReview: true,
  lastReview: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateFlashcardSchema = FlashcardSchema.partial().required({
  id: true,
  userId: true,
});

export type Flashcard = z.infer<typeof FlashcardSchema>;
export type CreateFlashcardInput = z.infer<typeof CreateFlashcardSchema>;
export type UpdateFlashcardInput = z.infer<typeof UpdateFlashcardSchema>;
