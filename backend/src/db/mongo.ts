import { Db, MongoClient, MongoClientOptions } from "mongodb";

let client: MongoClient | null = null;
let db: Db | null = null;
let connecting: Promise<Db> | null = null;

function dbNameFromUri(uri: string): string | null {
  const noQuery = uri.split("?")[0] ?? uri;
  const slash = noQuery.lastIndexOf("/");
  if (slash === -1) return null;
  const candidate = noQuery.slice(slash + 1);
  if (!candidate) return null;
  return decodeURIComponent(candidate);
}

export async function getDb(): Promise<Db> {
  if (db) return db;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI is not set. Create backend/.env from backend/.env.example and set MONGODB_URI."
    );
  }

  const dbName = process.env.MONGODB_DB_NAME ?? dbNameFromUri(uri) ?? "ai_knowledge_hub";

  if (!connecting) {
    connecting = (async () => {
      const options: MongoClientOptions = {};
      client = new MongoClient(uri, options);
      await client.connect();
      db = client.db(dbName);
      return db;
    })().catch(async (err) => {
      try {
        await client?.close();
      } catch {
        // ignore close errors
      } finally {
        client = null;
        db = null;
      }
      throw err;
    });
  }

  return connecting;
}

export async function closeDb() {
  try {
    await client?.close();
  } finally {
    client = null;
    db = null;
    connecting = null;
  }
}

