import type { GenerateFlashcardsInput, GeneratedFlashcard } from "./types";

const SYSTEM_PROMPT = `You are an expert flashcard creator. Your task is to create high-quality question-answer flashcards from the given text.

Rules:
1. Create clear, concise questions that test understanding
2. Provide accurate, complete answers
3. Add relevant tags for categorization
4. Focus on key concepts and important details
5. Avoid overly simple or overly complex questions

IMPORTANT: You must respond with a valid JSON object containing a "flashcards" array. Each flashcard must have "question", "answer", and "tags" fields.

Example format:
{
  "flashcards": [
    {
      "question": "What is the capital of France?",
      "answer": "Paris",
      "tags": ["geography", "europe"]
    }
  ]
}`;

export async function generateFlashcards(input: GenerateFlashcardsInput): Promise<GeneratedFlashcard[]> {
  const endpoint = `${input.baseUrl}/chat/completions`;
  
  console.log("[AI] Calling endpoint:", endpoint);
  console.log("[AI] Model:", input.model);
  console.log("[AI] Text length:", input.text.length);
  
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${input.apiKey}`,
      },
      body: JSON.stringify({
        model: input.model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: `Create ${input.count} flashcards from this text:\n\n${input.text}` },
        ],
        response_format: { type: "json_object" },
      }),
    });

    console.log("[AI] Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[AI] API error response:", errorText);
      throw new Error(`API error (${response.status}): ${errorText || response.statusText}`);
    }

    const data = await response.json() as { choices: { message: { content: string } }[] };
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      console.error("[AI] Invalid response structure:", JSON.stringify(data).substring(0, 500));
      throw new Error("Invalid API response structure");
    }
    
    const content = data.choices[0].message.content;
    console.log("[AI] Raw content:", content.substring(0, 200));
    
    // Try to parse JSON
    let parsed: any;
    try {
      parsed = JSON.parse(content);
    } catch (parseError) {
      console.error("[AI] JSON parse error. Content:", content);
      throw new Error("Failed to parse AI response as JSON. The AI returned: " + content.substring(0, 100));
    }
    
    // Validate structure
    if (!parsed) {
      throw new Error("AI returned null or undefined");
    }
    
    // Handle different response formats
    let flashcards: GeneratedFlashcard[];
    
    if (Array.isArray(parsed)) {
      // Direct array format
      flashcards = parsed;
    } else if (parsed.flashcards && Array.isArray(parsed.flashcards)) {
      // Object with flashcards array
      flashcards = parsed.flashcards;
    } else {
      // Try to find any array in the response
      const possibleArrays = Object.values(parsed).filter(v => Array.isArray(v));
      if (possibleArrays.length > 0) {
        flashcards = possibleArrays[0] as GeneratedFlashcard[];
      } else {
        console.error("[AI] Unexpected response format:", parsed);
        throw new Error("Unexpected response format from AI. Expected flashcards array.");
      }
    }
    
    // Validate each flashcard
    const validCards = flashcards.filter((card, index) => {
      if (!card.question || !card.answer) {
        console.warn(`[AI] Card ${index} missing question or answer:`, card);
        return false;
      }
      return true;
    });
    
    console.log("[AI] Valid cards:", validCards.length, "/", flashcards.length);
    
    if (validCards.length === 0) {
      throw new Error("AI returned no valid flashcards");
    }
    
    return validCards;
  } catch (error) {
    if (error instanceof Error) {
      // Check for network errors
      if (error.message.includes("fetch failed") || error.message.includes("timeout") || error.message.includes("ECONNREFUSED")) {
        throw new Error(
          `Failed to connect to API endpoint (${input.baseUrl}). ` +
          `Possible causes:\n` +
          `1. Network connectivity issues\n` +
          `2. API endpoint is incorrect or unreachable\n` +
          `3. If using OpenAI from China, you may need a VPN or use a proxy service like OpenRouter\n` +
          `4. If using Ollama locally, make sure it's running on the correct port`
        );
      }
    }
    throw error;
  }
}
