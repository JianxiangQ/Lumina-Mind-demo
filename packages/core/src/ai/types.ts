import { z } from "zod";

export const GenerateFlashcardsInputSchema = z.object({
  text: z.string().min(1),
  baseUrl: z.string().min(1),
  apiKey: z.string().min(1),
  model: z.string().min(1),
  count: z.number().int().positive().default(5),
});

export const GeneratedFlashcardSchema = z.object({
  question: z.string(),
  answer: z.string(),
  tags: z.array(z.string()),
});

export type GenerateFlashcardsInput = z.infer<typeof GenerateFlashcardsInputSchema>;
export type GeneratedFlashcard = z.infer<typeof GeneratedFlashcardSchema>;
