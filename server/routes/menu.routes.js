// server/routes/menu.routes.js
import { Router } from "express";
import { getDB } from "../db.js";
import { ObjectId } from "mongodb";

const router = Router();

/**
 * GET /api/menu
 * Return all items (projection hides internal fields if desired)
 */
router.get("/",async(req,res,next)=>{
  try{
    const db = getDB();
    const docs = await db.collection("menu").find({}).sort({name:1}).toArray();
    res.json(docs);
  } catch (err){
    next(err);
  }
});

/**
 * GET /api/menu/:id
 * Return a single item by id
 */
router.get("/:id", async (req, res, next) => {
  try {
    const db = getDB();
    const _id = new ObjectId(req.params.id);
    const doc = await db.collection("menu").findOne({ _id });

    if (!doc) return res.status(404).json({ error: "Item not found" });
    res.json(doc);
  } catch (err) {
    // If ObjectId cast fails or other error:
    next(err);
  }
});

/**
 * POST /api/menu
 * Create a new item
 * body: { name, price, tags? }
 */
router.post("/", async (req, res, next) => {
  try {
    const { name, price, tags = [] } = req.body;

    if (!name || typeof price !== "number") {
      return res.status(400).json({ error: "name and numeric price required" });
    }

    const db = getDB();
    const result = await db.collection("menu").insertOne({ name, price, tags });
    const created = await db.collection("menu").findOne({ _id: result.insertedId });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/menu/:id
 * Update an item (full or partial)
 */
router.put("/:id", async (req, res, next) => {
  try {
    const db = getDB();
    const _id = new ObjectId(req.params.id);

    const patch = {};
    if (req.body.name) patch.name = req.body.name;
    if (typeof req.body.price === "number") patch.price = req.body.price;
    if (Array.isArray(req.body.tags)) patch.tags = req.body.tags;

    const result = await db.collection("menu").findOneAndUpdate(
      { _id },
      { $set: patch },
      { returnDocument: "after" }
    );

    if (!result.value) return res.status(404).json({ error: "Item not found" });
    res.json(result.value);
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/menu/:id
 */
router.delete("/:id", async (req, res, next) => {
  try {
    const db = getDB();
    const _id = new ObjectId(req.params.id);
    const result = await db.collection("menu").deleteOne({ _id });
    if (result.deletedCount === 0)
      return res.status(404).json({ error: "Item not found" });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

export default router;
