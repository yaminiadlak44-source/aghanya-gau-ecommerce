import { Router } from "express";
import Product from "../models/Product.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
const router = Router();
router.get("/", async (req, res) => {
  const query = {};
  if (req.query.category && req.query.category !== "All") query.category = req.query.category;
  if (req.query.search) query.$or = [{ name: new RegExp(req.query.search, "i") }, { nameHi: new RegExp(req.query.search, "i") }];
  let db = Product.find(query);
  if (req.query.sort === "low") db = db.sort({ price: 1 });
  else if (req.query.sort === "high") db = db.sort({ price: -1 });
  else db = db.sort({ featured: -1, createdAt: -1 });
  res.json(await db);
});
router.get("/:id", async (req, res) => {
  const item = await Product.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Product not found." });
  res.json(item);
});
router.post("/", requireAuth, requireAdmin, async (req, res) => res.status(201).json(await Product.create(req.body)));
router.put("/:id", requireAuth, requireAdmin, async (req, res) => {
  const item = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: "Product not found." });
  res.json(item);
});
router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id); res.json({ message: "Product deleted." });
});
export default router;
