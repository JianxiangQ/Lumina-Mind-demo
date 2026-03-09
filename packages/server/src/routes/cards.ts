import { Request, Response } from "express";
import {
  createFlashcard,
  getFlashcard,
  listFlashcards,
  updateFlashcard,
  deleteFlashcard,
  CreateFlashcardSchema,
  UpdateFlashcardSchema,
} from "@my-app/core/flashcard";

const USER_ID = "demo-user";

export async function getCards(req: Request, res: Response): Promise<void> {
  try {
    const { cardId } = req.params;
    
    if (cardId) {
      const card = await getFlashcard(USER_ID, cardId);
      if (!card) {
        res.status(404).json({ error: "Not found" });
        return;
      }
      res.json(card);
    } else {
      const cards = await listFlashcards(USER_ID);
      res.json(cards);
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}

export async function createCard(req: Request, res: Response): Promise<void> {
  try {
    const input = CreateFlashcardSchema.parse({
      ...req.body,
      userId: USER_ID,
    });
    const card = await createFlashcard(input);
    res.status(201).json(card);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}

export async function updateCard(req: Request, res: Response): Promise<void> {
  try {
    const { cardId } = req.params;
    if (!cardId) {
      res.status(400).json({ error: "Missing cardId" });
      return;
    }
    
    const input = UpdateFlashcardSchema.parse({
      ...req.body,
      id: cardId,
      userId: USER_ID,
    });
    const card = await updateFlashcard(input);
    res.json(card);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}

export async function deleteCard(req: Request, res: Response): Promise<void> {
  try {
    const { cardId } = req.params;
    if (!cardId) {
      res.status(400).json({ error: "Missing cardId" });
      return;
    }
    
    await deleteFlashcard(USER_ID, cardId);
    res.json({ success: true });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}
