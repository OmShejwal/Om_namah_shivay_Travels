import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { getDb, cryptoRandomId } from "./db.js";

const app = express();
const PORT = process.env.PORT || 4000;

const corsOpts = {
  origin: true,
  credentials: false,
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type"]
};
app.use(cors(corsOpts));
app.options("*", cors(corsOpts));
app.use(express.json({ limit: "1mb" }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const stitchDir = path.resolve(__dirname, "../../stitch");
app.use("/stitch", express.static(stitchDir));

app.get("/api/health", async (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

app.get("/api/tours", async (req, res) => {
  const db = await getDb();
  const rows = await db.all(`SELECT * FROM tours ORDER BY created_at DESC`);
  const tours = rows.map(r => ({
    id: r.id,
    title_mr: r.title_mr,
    description_mr: r.description_mr,
    price: r.price,
    duration_days: r.duration_days,
    images: JSON.parse(r.images || "[]"),
    itinerary: JSON.parse(r.itinerary_json || "[]"),
    created_at: r.created_at
  }));
  res.json({ items: tours });
});

app.get("/api/tours/:id", async (req, res) => {
  const db = await getDb();
  const r = await db.get(`SELECT * FROM tours WHERE id = ?`, [req.params.id]);
  if (!r) return res.status(404).json({ error: "not_found" });
  res.json({
    id: r.id,
    title_mr: r.title_mr,
    description_mr: r.description_mr,
    price: r.price,
    duration_days: r.duration_days,
    images: JSON.parse(r.images || "[]"),
    itinerary: JSON.parse(r.itinerary_json || "[]"),
    created_at: r.created_at
  });
});

app.post("/api/tours", async (req, res) => {
  const { title_mr, description_mr, price, duration_days, images = [], itinerary = [] } = req.body || {};
  if (!title_mr || !price || !duration_days) return res.status(400).json({ error: "invalid_input" });
  const id = cryptoRandomId();
  const db = await getDb();
  await db.run(
    `INSERT INTO tours (id, title_mr, description_mr, price, duration_days, images, itinerary_json)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, title_mr, description_mr || "", price, duration_days, JSON.stringify(images), JSON.stringify(itinerary)]
  );
  res.status(201).json({ id });
});

app.post("/api/bookings", async (req, res) => {
  const { user_email, tour_id, date, passengers } = req.body || {};
  if (!user_email || !tour_id) return res.status(400).json({ error: "invalid_input" });
  const id = cryptoRandomId();
  const db = await getDb();
  await db.run(
    `INSERT INTO bookings (id, user_email, tour_id, status, date, passengers) VALUES (?, ?, ?, 'pending', ?, ?)`,
    [id, user_email, tour_id, date || null, Math.max(1, parseInt(passengers || 1, 10))]
  );
  res.status(201).json({ id, status: "pending" });
});

app.get("/api/bookings", async (req, res) => {
  const { user_email } = req.query;
  const db = await getDb();
  const sql = `
    SELECT b.*, t.title_mr AS tour_title, t.price AS tour_price,
           (COALESCE(b.passengers,1) * t.price) AS total_amount
    FROM bookings b
    JOIN tours t ON t.id = b.tour_id
    ${user_email ? "WHERE b.user_email = ?" : ""}
    ORDER BY b.created_at DESC
  `;
  const rows = await db.all(sql, user_email ? [user_email] : []);
  res.json({ items: rows });
});

app.post("/api/ai/plan", async (req, res) => {
  const { query, user_email } = req.body || {};
  if (!query) return res.status(400).json({ error: "invalid_input" });
  const itinerary = [
    { day: 1, title: "वाराणसी आगमन", notes: "गंगा आरती" },
    { day: 2, title: "काशी विश्वनाथ", notes: "स्थानिक दर्शन" },
    { day: 3, title: "अयोध्या प्रयाण", notes: "राम मंदिर दर्शन" },
    { day: 4, title: "अयोध्या दर्शन", notes: "हनुमान गढी" },
    { day: 5, title: "प्रस्थान", notes: "स्मृती खरेदी" }
  ];
  const db = await getDb();
  const chatId = cryptoRandomId();
  await db.run(
    `INSERT INTO ai_chats (id, user_email, messages_json) VALUES (?, ?, ?)`,
    [chatId, user_email || null, JSON.stringify([{ role: "user", content_mr: query }, { role: "assistant", content_mr: "तयार आराखडा", itinerary }])]
  );
  res.json({ chat_id: chatId, itinerary });
});

app.listen(PORT, () => {
  console.log(`API on http://localhost:${PORT}`);
});
