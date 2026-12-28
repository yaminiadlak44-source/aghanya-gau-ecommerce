import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import { requireAuth, requireAdmin } from "./middleware/auth.js";
import User from "./models/User.js";
dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());
app.get("/api/health", (_, res) => res.json({ ok: true, name: "Aghanya Gau API" }));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.get("/api/admin/stats", requireAuth, requireAdmin, async (_, res) => {
  const [users, orders, products, revenue] = await Promise.all([
    User.countDocuments(), mongoose.model("Order").countDocuments(),
    mongoose.model("Product").countDocuments(),
    mongoose.model("Order").aggregate([{ $match: { status: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$total" } } }])
  ]);
  res.json({ users, orders, products, revenue: revenue[0]?.total || 0 });
});
const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/aghanya_gau")
  .then(() => app.listen(port, () => console.log(`API running on ${port}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
