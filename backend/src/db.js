import path from "path";
import { fileURLToPath } from "url";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "..", "data.sqlite");

export async function getDb() {
  const db = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });
  await db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
  `);
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS tours (
      id TEXT PRIMARY KEY,
      title_mr TEXT NOT NULL,
      description_mr TEXT,
      price INTEGER NOT NULL,
      duration_days INTEGER NOT NULL,
      images TEXT,
      itinerary_json TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      user_email TEXT NOT NULL,
      tour_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      date TEXT,
      payment_id TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
    );
    CREATE TABLE IF NOT EXISTS ai_chats (
      id TEXT PRIMARY KEY,
      user_email TEXT,
      messages_json TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
  const row = await db.get(`SELECT COUNT(*) AS c FROM tours`);
  if (row && row.c === 0) {
    const sampleId = cryptoRandomId();
    await db.run(
      `INSERT INTO tours (id, title_mr, description_mr, price, duration_days, images, itinerary_json)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        sampleId,
        "काशी-अयोध्या यात्रा",
        "५ दिवसांची आध्यात्मिक यात्रा",
        14500,
        5,
        JSON.stringify(["https://picsum.photos/seed/kashi/800/400"]),
        JSON.stringify([
          { day: 1, title: "वाराणसी आगमन", notes: "गंगा आरती" },
          { day: 2, title: "वाराणसी दर्शन", notes: "काशी विश्वनाथ" },
          { day: 3, title: "अयोध्या प्रयाण", notes: "राम मंदिर दर्शन" },
          { day: 4, title: "अयोध्या दर्शन", notes: "हनुमान गढी" },
          { day: 5, title: "प्रस्थान", notes: "स्मृती खरेदी" }
        ])
      ]
    );
  }
  try {
    await db.exec(`ALTER TABLE bookings ADD COLUMN passengers INTEGER DEFAULT 1`);
  } catch (e) {
    // ignore if exists
  }
  return db;
}

export function cryptoRandomId() {
  const bytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
  const hex = [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
  return [
    hex.substring(0, 8),
    hex.substring(8, 12),
    hex.substring(12, 16),
    hex.substring(16, 20),
    hex.substring(20)
  ].join("-");
}
