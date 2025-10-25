// server/seed.js
import { connectDB, getDB, closeDB } from "./db.js";

const seed = [
  { name: "Latte", price: 5.5, tags: ["espresso", "milk"] },
  { name: "Cappuccino", price: 6.0, tags: ["foam", "espresso"] },
  { name: "Mocha", price: 6.5, tags: ["chocolate", "espresso"] }
];

(async function run() {
  try {
    await connectDB();
    const db = getDB();
    await db.collection("menu").deleteMany({});
    await db.collection("menu").insertMany(seed);
    console.log("✅ Seeded menu items");
  } catch (e) {
    console.error(e);
  } finally {
    await closeDB();
  }
})();
