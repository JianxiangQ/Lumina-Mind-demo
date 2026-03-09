"use client";

import { useState, useEffect } from "react";
import { fetchDueCards, submitReview } from "@/lib/api";

interface Card {
  id: string;
  question: string;
  answer: string;
  difficulty: string;
}

export default function ReviewPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    loadCards();
  }, []);

  async function loadCards() {
    try {
      const data = await fetchDueCards();
      setCards(data);
    } catch (error) {
      console.error("Failed to load cards:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleReview(quality: "again" | "hard" | "good" | "easy") {
    const card = cards[currentIndex];
    try {
      await submitReview(card.id, quality);
      const nextIndex = currentIndex + 1;
      if (nextIndex >= cards.length) {
        setCompleted(true);
      } else {
        setCurrentIndex(nextIndex);
        setShowAnswer(false);
      }
    } catch (error) {
      console.error("Failed to submit review:", error);
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (completed || cards.length === 0) {
    return (
      <div className="text-center py-8">
        <h1 className="text-2xl font-bold mb-4">All Done!</h1>
        <p className="text-gray-600 dark:text-gray-300">No cards due for review.</p>
        <a href="/cards" className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Manage Cards
        </a>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      <div className="mb-4 text-center">
        <span className="text-sm text-gray-500">
          Card {currentIndex + 1} of {cards.length}
        </span>
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="mb-4">
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
            {currentCard.difficulty}
          </span>
        </div>

        <h2 className="text-xl font-medium mb-6">{currentCard.question}</h2>

        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            className="w-full py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Show Answer
          </button>
        ) : (
          <>
            <div className="p-4 mb-6 bg-gray-50 dark:bg-gray-700 rounded">
              <p>{currentCard.answer}</p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <button
                onClick={() => handleReview("again")}
                className="py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Again
              </button>
              <button
                onClick={() => handleReview("hard")}
                className="py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
              >
                Hard
              </button>
              <button
                onClick={() => handleReview("good")}
                className="py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Good
              </button>
              <button
                onClick={() => handleReview("easy")}
                className="py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Easy
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
