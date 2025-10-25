// server/db.js
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri || !dbName) {
  throw new Error("Missing MONGODB_URI or MONGODB_DB in .env");
}

// Create one client for the whole app (avoid reconnecting per request)
const client = new MongoClient(uri, {
  // sensible defaults; pool options are automatic in v6+
});

let db; // cached db instance

export async function connectDB() {
  if (db) return db;              // reuse if connected
  await client.connect();         // establish TCP + handshake
  db = client.db(dbName);         // pick a database
  return db;
}

export function getDB() {
  if (!db) throw new Error("DB not initialized. Call connectDB() first.");
  return db;
}

export async function closeDB() {
  await client.close();
  db = undefined;
}
