import { Request, Response } from "express";
import { exportToJSON, importFromJSON } from "@my-app/core/flashcard";

const USER_ID = "demo-user";

export async function exportData(_req: Request, res: Response): Promise<void> {
  try {
    const jsonData = await exportToJSON(USER_ID);
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", "attachment; filename=lumina-mind-backup.json");
    res.send(jsonData);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}

export async function importData(req: Request, res: Response): Promise<void> {
  try {
    const { data } = req.body;
    if (!data) {
      res.status(400).json({ error: "Missing data" });
      return;
    }
    
    const count = await importFromJSON(USER_ID, data);
    res.json({ success: true, imported: count });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : "Internal error" });
  }
}
