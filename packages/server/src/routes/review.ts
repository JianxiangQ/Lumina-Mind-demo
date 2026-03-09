import { Request, Response } from "express";
import { getDueCards, updateFlashcard } from "@my-app/core/flashcard";
import { sm2, ReviewQualitySchema } from "@my-app/core/repetition";

const USER_ID = "demo-user";

export async function getReviewCards(_req: Request, res: Response): Promise<void> {
  try {
    const cards = await getDueCards(USER_ID);
    res.json(cards);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}

export async function submitReview(req: Request, res: Response): Promise<void> {
  try {
    const { cardId } = req.params;
    const quality = ReviewQualitySchema.parse(req.body.quality);
    
    const cards = await getDueCards(USER_ID);
    const card = cards.find((c) => c.id === cardId);
    
    if (!card) {
      res.status(404).json({ error: "Card not found or not due for review" });
      return;
    }

    const result = sm2({
      quality,
      interval: card.interval,
      easeFactor: card.easeFactor,
      repetitions: card.repetitions,
    });

    const updated = await updateFlashcard({
      id: card.id,
      userId: USER_ID,
      interval: result.interval,
      easeFactor: result.easeFactor,
      repetitions: result.repetitions,
      nextReview: result.nextReview,
      lastReview: new Date().toISOString(),
    });

    res.json(updated);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}
