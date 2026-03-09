"use client";

import { useState } from "react";

const STORAGE_KEY = "lumina-mind-settings";

interface Settings {
  baseUrl: string;
  apiKey: string;
  model: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved 
        ? JSON.parse(saved) 
        : { baseUrl: "https://api.openai.com/v1", apiKey: "", model: "gpt-4o-mini" };
    }
    return { baseUrl: "https://api.openai.com/v1", apiKey: "", model: "gpt-4o-mini" };
  });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-4">API Configuration (BYOK)</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          Configure your LLM API endpoint. Supports any OpenAI-compatible API.
        </p>
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Base URL</label>
          <input
            type="text"
            value={settings.baseUrl}
            onChange={(e) => setSettings({ ...settings, baseUrl: e.target.value })}
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            placeholder="https://api.openai.com/v1"
          />
          <p className="text-xs text-gray-500 mt-1">
            Base URL of the API endpoint (e.g., https://api.openai.com/v1)
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">API Key</label>
          <input
            type="password"
            value={settings.apiKey}
            onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            placeholder="Enter your API key"
          />
          <p className="text-xs text-gray-500 mt-1">
            Your API key is stored locally and never sent to our servers.
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Model</label>
          <input
            type="text"
            value={settings.model}
            onChange={(e) => setSettings({ ...settings, model: e.target.value })}
            className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            placeholder="gpt-4o-mini"
          />
          <p className="text-xs text-gray-500 mt-1">
            Model name to use (e.g., gpt-4o-mini, claude-3-haiku-20240307, glm-4-flash)
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>

      <div className="mt-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-4">Compatible Providers</h2>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <li><strong>OpenAI:</strong> https://api.openai.com/v1 — sk-...</li>
          <li><strong>Anthropic:</strong> https://api.anthropic.com/v1 — sk-ant-...</li>
          <li><strong>OpenRouter:</strong> https://openrouter.ai/api/v1 — sk-or-...</li>
          <li><strong>Ollama:</strong> http://localhost:11434/v1 — (no key needed)</li>
          <li><strong>Zhipu AI:</strong> https://open.bigmodel.cn/api/paas/v4 — (your key)</li>
        </ul>
      </div>
    </div>
  );
}
