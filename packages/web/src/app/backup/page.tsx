"use client";

import { useState } from "react";

export default function BackupPage() {
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleExport() {
    setExporting(true);
    setMessage("");
    try {
      const response = await fetch("http://localhost:3001/backup/export");
      if (!response.ok) throw new Error("Export failed");
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `lumina-mind-backup-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setMessage("Export successful!");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Export failed");
    } finally {
      setExporting(false);
    }
  }

  async function handleImport(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setMessage("");
    try {
      const text = await file.text();
      const response = await fetch("http://localhost:3001/backup/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: text }),
      });
      
      if (!response.ok) throw new Error("Import failed");
      
      const result = await response.json();
      setMessage(`Successfully imported ${result.imported} cards!`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Import failed");
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="px-4 py-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Backup & Restore</h1>

      <div className="space-y-6">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-4">Export Data</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Export all your flashcards to a JSON file for backup or migration.
          </p>
          <button
            onClick={handleExport}
            disabled={exporting}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {exporting ? "Exporting..." : "Export All Cards"}
          </button>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
          <h2 className="text-lg font-medium mb-4">Import Data</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Import flashcards from a previously exported JSON file.
          </p>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            disabled={importing}
            className="mb-4 block w-full text-sm text-gray-500
              file:mr-4 file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-violet-50 file:text-violet-700
              hover:file:bg-violet-100"
          />
          {message && (
            <div className={`p-3 rounded ${
              message.includes("success") || message.includes("Successfully")
                ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-200"
                : "bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200"
            }`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
