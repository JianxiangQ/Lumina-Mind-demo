import initSqlJs, { Database, SqlJsStatic } from "sql.js";
import type { Flashcard, CreateFlashcardInput, UpdateFlashcardInput } from "./types";
import path from "path";
import os from "os";
import fs from "fs";

const DATA_DIR = path.join(os.homedir(), ".lumina-mind");
const DB_PATH = path.join(DATA_DIR, "flashcards.db");

let SQL: SqlJsStatic | null = null;
let db: Database | null = null;

async function initDatabase(): Promise<void> {
  if (!SQL) {
    SQL = await initSqlJs();
  }
  
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  
  if (fs.existsSync(DB_PATH)) {
    const data = fs.readFileSync(DB_PATH);
    db = new SQL.Database(data);
  } else {
    db = new SQL.Database();
    createTables();
  }
}

function createTables(): void {
  if (!db) return;
  
  db.run(`
    CREATE TABLE IF NOT EXISTS flashcards (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      source TEXT NOT NULL,
      tags TEXT,
      difficulty TEXT NOT NULL,
      interval INTEGER NOT NULL,
      ease_factor REAL NOT NULL,
      repetitions INTEGER NOT NULL,
      next_review TEXT NOT NULL,
      last_review TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    
    CREATE INDEX IF NOT EXISTS idx_user_review ON flashcards(user_id, next_review);
    CREATE INDEX IF NOT EXISTS idx_user_id ON flashcards(user_id);
  `);
  
  saveDatabase();
}

function saveDatabase(): void {
  if (!db) return;
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

function getDatabase(): Database {
  if (!db) {
    throw new Error("Database not initialized. Call initDatabase() first.");
  }
  return db;
}

function generateId(): string {
  return `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function getNextReviewDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  return tomorrow.toISOString();
}

function queryToObjects(results: { columns: string[]; values: any[][] }[]): Record<string, any>[] {
  if (!results || results.length === 0) return [];
  
  const result = results[0];
  return result.values.map((row) => {
    const obj: Record<string, any> = {};
    result.columns.forEach((col, idx) => {
      obj[col] = row[idx];
    });
    return obj;
  });
}

export async function createFlashcard(input: CreateFlashcardInput): Promise<Flashcard> {
  await initDatabase();
  
  const now = new Date().toISOString();
  const card: Flashcard = {
    id: generateId(),
    ...input,
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReview: getNextReviewDate(),
    createdAt: now,
    updatedAt: now,
  };

  const database = getDatabase();
  database.run(`
    INSERT INTO flashcards (
      id, user_id, question, answer, source, tags, difficulty,
      interval, ease_factor, repetitions, next_review, last_review,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    card.id,
    card.userId,
    card.question,
    card.answer,
    card.source,
    JSON.stringify(card.tags ?? []),
    card.difficulty,
    card.interval,
    card.easeFactor,
    card.repetitions,
    card.nextReview,
    card.lastReview ?? null,
    card.createdAt,
    card.updatedAt
  ]);

  saveDatabase();
  return card;
}

export async function getFlashcard(userId: string, cardId: string): Promise<Flashcard | null> {
  await initDatabase();
  
  const database = getDatabase();
  const results = database.exec(`
    SELECT * FROM flashcards WHERE user_id = '${userId}' AND id = '${cardId}'
  `);
  
  const rows = queryToObjects(results);
  if (rows.length === 0) return null;

  const row = rows[0];
  return {
    id: row.id,
    userId: row.user_id,
    question: row.question,
    answer: row.answer,
    source: row.source,
    tags: JSON.parse(row.tags || "[]"),
    difficulty: row.difficulty,
    interval: row.interval,
    easeFactor: row.ease_factor,
    repetitions: row.repetitions,
    nextReview: row.next_review,
    lastReview: row.last_review,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listFlashcards(userId: string): Promise<Flashcard[]> {
  await initDatabase();
  
  const database = getDatabase();
  const results = database.exec(`
    SELECT * FROM flashcards WHERE user_id = '${userId}' ORDER BY created_at DESC
  `);
  
  const rows = queryToObjects(results);

  return rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    question: row.question,
    answer: row.answer,
    source: row.source,
    tags: JSON.parse(row.tags || "[]"),
    difficulty: row.difficulty,
    interval: row.interval,
    easeFactor: row.ease_factor,
    repetitions: row.repetitions,
    nextReview: row.next_review,
    lastReview: row.last_review,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function updateFlashcard(input: UpdateFlashcardInput): Promise<Flashcard> {
  await initDatabase();
  
  const { id, userId, ...updates } = input;
  const now = new Date().toISOString();

  const database = getDatabase();
  
  const fields: string[] = [];
  const values: any[] = [];

  for (const [key, value] of Object.entries(updates)) {
    if (value !== undefined) {
      const dbKey = key === "userId" ? "user_id" : 
                   key === "easeFactor" ? "ease_factor" :
                   key === "nextReview" ? "next_review" :
                   key === "lastReview" ? "last_review" :
                   key === "createdAt" ? "created_at" :
                   key === "updatedAt" ? "updated_at" : key;
      
      fields.push(`${dbKey} = ?`);
      values.push(key === "tags" ? JSON.stringify(value) : value);
    }
  }

  fields.push("updated_at = ?");
  values.push(now);
  values.push(userId, id);

  database.run(`
    UPDATE flashcards SET ${fields.join(", ")} WHERE user_id = ? AND id = ?
  `, values);

  saveDatabase();
  return (await getFlashcard(userId, id))!;
}

export async function deleteFlashcard(userId: string, cardId: string): Promise<void> {
  await initDatabase();
  
  const database = getDatabase();
  database.run("DELETE FROM flashcards WHERE user_id = ? AND id = ?", [userId, cardId]);
  saveDatabase();
}

export async function getDueCards(userId: string): Promise<Flashcard[]> {
  await initDatabase();
  
  const database = getDatabase();
  const now = new Date().toISOString();

  const results = database.exec(`
    SELECT * FROM flashcards 
    WHERE user_id = '${userId}' AND next_review <= '${now}'
    ORDER BY next_review ASC
  `);
  
  const rows = queryToObjects(results);

  return rows.map((row) => ({
    id: row.id,
    userId: row.user_id,
    question: row.question,
    answer: row.answer,
    source: row.source,
    tags: JSON.parse(row.tags || "[]"),
    difficulty: row.difficulty,
    interval: row.interval,
    easeFactor: row.ease_factor,
    repetitions: row.repetitions,
    nextReview: row.next_review,
    lastReview: row.last_review,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function exportToJSON(userId: string): Promise<string> {
  const cards = await listFlashcards(userId);
  return JSON.stringify(cards, null, 2);
}

export async function importFromJSON(userId: string, data: string | any[]): Promise<number> {
  await initDatabase();
  
  const cards = typeof data === 'string' ? JSON.parse(data) : data;
  const database = getDatabase();
  
  let count = 0;

  for (const card of cards) {
    try {
      database.run(`
        INSERT INTO flashcards (
          id, user_id, question, answer, source, tags, difficulty,
          interval, ease_factor, repetitions, next_review, last_review,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        card.id,
        userId,
        card.question,
        card.answer,
        card.source,
        JSON.stringify(card.tags ?? []),
        card.difficulty,
        card.interval,
        card.easeFactor,
        card.repetitions,
        card.nextReview,
        card.lastReview ?? null,
        card.createdAt,
        card.updatedAt
      ]);
      count++;
    } catch (error) {
      console.error(`Failed to import card ${card.id}:`, error);
    }
  }

  saveDatabase();
  return count;
}

export function closeDatabase(): void {
  if (db) {
    saveDatabase();
    db.close();
    db = null;
  }
}
