import { Router } from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
const router = Router();
router.post("/", requireAuth, async (req, res) => {
  const { items, address } = req.body;
  if (!items?.length || !address?.name || !address?.phone || !address?.line1 || !address?.pincode) return res.status(400).json({ message: "Please complete your cart and delivery address." });
  const ids = items.map(i => i.productId);
  const products = await Product.find({ _id: { $in: ids } });
  const orderItems = items.map(i => {
    const p = products.find(x => String(x._id) === String(i.productId));
    if (!p) throw new Error("A product in your cart is no longer available.");
    const quantity = Math.max(1, Math.min(20, Number(i.quantity) || 1));
    return { product: p._id, name: p.name, image: p.image, price: p.price, quantity };
  });
  const total = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  res.status(201).json(await Order.create({ user: req.user._id, items: orderItems, address, total }));
});
router.get("/mine", requireAuth, async (req, res) => res.json(await Order.find({ user: req.user._id }).sort({ createdAt: -1 })));
router.get("/", requireAuth, requireAdmin, async (_, res) => res.json(await Order.find().populate("user", "name email").sort({ createdAt: -1 })));
router.patch("/:id/status", requireAuth, requireAdmin, async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })));
export default router;
