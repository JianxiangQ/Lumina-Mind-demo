"use client";

import { useState, useEffect } from "react";
import { fetchCards, createCard, deleteCard } from "@/lib/api";

interface Card {
  id: string;
  question: string;
  answer: string;
  tags: string[];
  difficulty: string;
  source: string;
  nextReview: string;
  repetitions: number;
}

export default function CardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
    tags: "",
    difficulty: "medium" as "easy" | "medium" | "hard",
  });

  useEffect(() => {
    loadCards();
  }, []);

  async function loadCards() {
    try {
      const data = await fetchCards();
      setCards(data);
    } catch (error) {
      console.error("Failed to load cards:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createCard({
        question: formData.question,
        answer: formData.answer,
        tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
        difficulty: formData.difficulty,
      });
      setFormData({ question: "", answer: "", tags: "", difficulty: "medium" });
      setShowForm(false);
      loadCards();
    } catch (error) {
      console.error("Failed to create card:", error);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this card?")) return;
    try {
      await deleteCard(id);
      loadCards();
    } catch (error) {
      console.error("Failed to delete card:", error);
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Flashcards</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {showForm ? "Cancel" : "New Card"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Question</label>
            <textarea
              value={formData.question}
              onChange={(e) => setFormData({ ...formData, question: e.target.value })}
              className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              rows={2}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Answer</label>
            <textarea
              value={formData.answer}
              onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
              className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              rows={2}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              placeholder="tag1, tag2"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Difficulty</label>
            <select
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as "easy" | "medium" | "hard" })}
              className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Create Card
          </button>
        </form>
      )}

      <div className="space-y-4">
        {cards.length === 0 ? (
          <p className="text-center text-gray-500">No cards yet. Create your first card!</p>
        ) : (
          cards.map((card) => (
            <div key={card.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <p className="font-medium">{card.question}</p>
                  <p className="text-gray-600 dark:text-gray-300 mt-1">{card.answer}</p>
                  <div className="flex gap-2 mt-2">
                    {card.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    Next review: {new Date(card.nextReview).toLocaleDateString()} | 
                    Repetitions: {card.repetitions}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(card.id)}
                  className="ml-4 text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
