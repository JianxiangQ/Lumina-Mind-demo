const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export async function fetchCards() {
  const res = await fetch(`${API_URL}/cards`);
  if (!res.ok) throw new Error("Failed to fetch cards");
  return res.json();
}

export async function fetchCard(id: string) {
  const res = await fetch(`${API_URL}/cards/${id}`);
  if (!res.ok) throw new Error("Failed to fetch card");
  return res.json();
}

export async function createCard(data: {
  question: string;
  answer: string;
  tags?: string[];
  difficulty?: "easy" | "medium" | "hard";
}) {
  const res = await fetch(`${API_URL}/cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, source: "manual" }),
  });
  if (!res.ok) throw new Error("Failed to create card");
  return res.json();
}

export async function updateCard(
  id: string,
  data: Partial<{
    question: string;
    answer: string;
    tags: string[];
    difficulty: "easy" | "medium" | "hard";
  }>
) {
  const res = await fetch(`${API_URL}/cards/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update card");
  return res.json();
}

export async function deleteCard(id: string) {
  const res = await fetch(`${API_URL}/cards/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete card");
  return res.json();
}

export async function generateCards(data: {
  text: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  count?: number;
}) {
  const res = await fetch(`${API_URL}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to generate cards");
  return res.json();
}

export async function fetchDueCards() {
  const res = await fetch(`${API_URL}/review`);
  if (!res.ok) throw new Error("Failed to fetch due cards");
  return res.json();
}

export async function submitReview(cardId: string, quality: "again" | "hard" | "good" | "easy") {
  const res = await fetch(`${API_URL}/review/${cardId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quality }),
  });
  if (!res.ok) throw new Error("Failed to submit review");
  return res.json();
}
