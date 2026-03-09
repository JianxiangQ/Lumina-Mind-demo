import { Request, Response } from "express";
import { generateFlashcards, GenerateFlashcardsInputSchema } from "@my-app/core/ai";
import { createFlashcard } from "@my-app/core/flashcard";

const USER_ID = "demo-user";

export async function generateCards(req: Request, res: Response): Promise<void> {
  try {
    const input = GenerateFlashcardsInputSchema.parse(req.body);
    
    console.log("[Generate] Input received:", {
      baseUrl: input.baseUrl,
      model: input.model,
      textLength: input.text.length,
      count: input.count
    });
    
    const generatedCards = await generateFlashcards(input);
    
    console.log("[Generate] Cards generated:", generatedCards.length);

    const cards = await Promise.all(
      generatedCards.map((card, index) => {
        console.log(`[Generate] Creating card ${index + 1}:`, card.question.substring(0, 50));
        return createFlashcard({
          userId: USER_ID,
          question: card.question,
          answer: card.answer,
          tags: card.tags,
          source: "ai-generated",
          difficulty: "medium",
        });
      })
    );

    console.log("[Generate] Success:", cards.length, "cards created");
    res.status(201).json(cards);
  } catch (error) {
    // Safe error logging - avoid console.error with complex objects
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    const errorStack = error instanceof Error ? error.stack : "";
    
    console.error("[Generate] Error:", errorMessage);
    if (errorStack) {
      console.error("[Generate] Stack:", errorStack.split('\n').slice(0, 3).join('\n'));
    }
    
    res.status(500).json({ 
      error: errorMessage,
      timestamp: new Date().toISOString()
    });
  }
}