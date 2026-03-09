import express, { Request, Response } from "express";
import cors from "cors";
import {
  getCards,
  createCard,
  updateCard,
  deleteCard,
} from "./routes/cards";
import { generateCards } from "./routes/generate";
import { getReviewCards, submitReview } from "./routes/review";
import { exportData, importData } from "./routes/backup";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/cards", getCards);
app.get("/cards/:cardId", getCards);
app.post("/cards", createCard);
app.put("/cards/:cardId", updateCard);
app.delete("/cards/:cardId", deleteCard);

app.post("/generate", generateCards);

app.get("/review", getReviewCards);
app.post("/review/:cardId", submitReview);

app.get("/backup/export", exportData);
app.post("/backup/import", importData);

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Lumina Mind server running on http://localhost:${PORT}`);
});
