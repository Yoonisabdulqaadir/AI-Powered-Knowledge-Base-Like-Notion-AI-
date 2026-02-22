import "dotenv/config";
import cors from "cors";
import express from "express";
import { getDb, closeDb } from "./db/mongo";
import { serialize } from "./lib/serialize";

const app = express();

const port = Number(process.env.PORT ?? "4000");
const corsOriginRaw = process.env.CORS_ORIGIN ?? "http://localhost:3000";
const corsOrigins = corsOriginRaw
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins.length <= 1 ? (corsOrigins[0] ?? false) : corsOrigins
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "ai-knowledge-hub-backend",
    time: new Date().toISOString()
  });
});

app.get("/db/status", async (_req, res) => {
  try {
    const db = await getDb();
    const collections = await db.listCollections().toArray();
    res.json({
      ok: true,
      db: db.databaseName,
      collections: collections.map((c) => c.name)
    });
  } catch (e) {
    res.status(500).json({
      ok: false,
      error: e instanceof Error ? e.message : "Failed to connect to MongoDB"
    });
  }
});

app.get("/db/collections", async (_req, res) => {
  try {
    const db = await getDb();
    const collections = await db.listCollections().toArray();
    res.json({
      ok: true,
      db: db.databaseName,
      collections: collections.map((c) => c.name)
    });
  } catch (e) {
    res.status(500).json({
      ok: false,
      error: e instanceof Error ? e.message : "Failed to list collections"
    });
  }
});

app.get("/db/collections/:name/sample", async (req, res) => {
  const name = req.params.name;
  const rawLimit = req.query.limit;
  const limit = Math.min(
    50,
    Math.max(1, typeof rawLimit === "string" ? Number(rawLimit) || 5 : 5)
  );

  try {
    const db = await getDb();
    const docs = await db.collection(name).find({}).limit(limit).toArray();
    res.json({
      ok: true,
      db: db.databaseName,
      collection: name,
      limit,
      documents: serialize(docs)
    });
  } catch (e) {
    res.status(500).json({
      ok: false,
      error: e instanceof Error ? e.message : "Failed to fetch sample documents"
    });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found", path: req.path });
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(
    `[backend] listening on http://localhost:${port} (CORS: ${corsOrigins.join(", ") || "disabled"})`
  );
});

process.on("SIGINT", () => {
  void closeDb().finally(() => process.exit(0));
});
