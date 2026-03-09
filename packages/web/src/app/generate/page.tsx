"use client";

import { useState } from "react";
import { generateCards } from "@/lib/api";

const STORAGE_KEY = "lumina-mind-settings";

interface Settings {
  baseUrl: string;
  apiKey: string;
  model: string;
}

export default function GeneratePage() {
  const [text, setText] = useState("");
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ count: number } | null>(null);
  const [error, setError] = useState("");
  const [debugInfo, setDebugInfo] = useState("");

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    setDebugInfo("");

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setError("Please configure your API key in Settings first.");
        setLoading(false);
        return;
      }

      const settings: Settings = JSON.parse(saved);
      if (!settings.apiKey) {
        setError("Please configure your API key in Settings first.");
        setLoading(false);
        return;
      }

      // Validate settings
      if (!settings.baseUrl) {
        setError("Base URL is not configured. Please go to Settings.");
        setLoading(false);
        return;
      }

      if (!settings.model) {
        setError("Model is not configured. Please go to Settings.");
        setLoading(false);
        return;
      }

      setDebugInfo(`Connecting to ${settings.baseUrl} with model ${settings.model}...`);

      const cards = await generateCards({
        text,
        baseUrl: settings.baseUrl,
        apiKey: settings.apiKey,
        model: settings.model,
        count,
      });

      setResult({ count: cards.length });
      setText("");
      setDebugInfo("");
    } catch (err) {
      let errorMessage = err instanceof Error ? err.message : "Failed to generate cards";
      
      // Check for specific error types
      if (errorMessage.includes("Failed to fetch") || errorMessage.includes("NetworkError")) {
        errorMessage = `Network error: Unable to connect to the API server.\n\n` +
          `Possible causes:\n` +
          `1. The API endpoint URL is incorrect\n` +
          `2. Network connectivity issues\n` +
          `3. CORS policy blocking the request\n\n` +
          `Original error: ${errorMessage}`;
      }
      
      setError(errorMessage);
      console.error("Generation error:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Generate Flashcards with AI</h1>

      <form onSubmit={handleGenerate} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Text Content</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            rows={8}
            placeholder="Paste your study material here..."
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Number of Cards</label>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(parseInt(e.target.value) || 5)}
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            min={1}
            max={20}
          />
        </div>

        {debugInfo && !error && (
          <div className="mb-4 p-3 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded">
            {debugInfo}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 rounded whitespace-pre-wrap text-sm">
            <strong>Error:</strong><br/>
            {error}
          </div>
        )}

        {result && (
          <div className="mb-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200 rounded">
            Successfully generated {result.count} flashcards!
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Flashcards"}
        </button>
      </form>

      <div className="mt-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-2">Tips</h2>
        <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
          <li>Paste lecture notes, textbook excerpts, or any study material</li>
          <li>The AI will extract key concepts and create Q&A pairs</li>
          <li>Configure your API key in Settings before generating</li>
          <li>Generated cards can be edited in the Cards section</li>
        </ul>
      </div>
    </div>
  );
}