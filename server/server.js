// server/server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import menuRouter from "./routes/menu.routes.js";
import { connectDB } from "./db.js";

dotenv.config();
const app = express();

// Resolve __dirname with ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1) Middleware: parse JSON request bodies
app.use(express.json());

// 2) Serve static frontend from /public
app.use(express.static(path.join(__dirname, "../public")));

// 3) API routes
app.use("/api/menu", menuRouter);

// 4) Fallback route (SPA-style refresh safety, optional)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// 5) Error handler (last middleware)
app.use((err, req, res, next) => {
  console.error("❌", err);
  res.status(500).json({ error: "Internal Server Error" });
});

// Boot sequence: connect DB, then start HTTP server
const port = process.env.PORT || 3000;
const start = async () => {
  try {
    await connectDB();
    app.listen(port, () =>
      console.log(`☕ API ready on http://localhost:${port}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};
start();