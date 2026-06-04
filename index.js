import express from "express";
import cors from "cors";
import { verses } from "./data/verses.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Helper: random verse
function getRandomVerse() {
  return verses[Math.floor(Math.random() * verses.length)];
}

// 📌 Get today's verse (simple deterministic "daily" logic)
app.get("/verse/today", (req, res) => {
  const today = new Date().getDate();
  const verse = verses[today % verses.length];

  res.json({
    date: new Date().toDateString(),
    verse,
  });
});

// 🎲 Random verse
app.get("/verse/random", (req, res) => {
  res.json(getRandomVerse());
});

// 📚 Filter by book
app.get("/verse/book/:book", (req, res) => {
  const book = req.params.book.toLowerCase();

  const filtered = verses.filter((v) =>
    v.book.toLowerCase() === book
  );

  if (filtered.length === 0) {
    return res.status(404).json({
      message: "No verses found for that book",
    });
  }

  res.json(filtered);
});

// 🔎 Search verse text
app.get("/verse/search", (req, res) => {
  const q = req.query.q?.toLowerCase();

  if (!q) {
    return res.status(400).json({
      message: "Query required",
    });
  }

  const results = verses.filter((v) =>
    v.text.toLowerCase().includes(q)
  );

  res.json(results);
});

app.listen(PORT, () => {
  console.log(
    `Daily Verse API running on http://localhost:${PORT}`
  );
});