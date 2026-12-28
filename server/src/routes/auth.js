import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
const tokenFor = user => jwt.sign({ id: user._id }, process.env.JWT_SECRET || "dev_secret_change_me", { expiresIn: "7d" });
const safe = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 8) return res.status(400).json({ message: "Name, email and password (minimum 8 characters) are required." });
    if (await User.findOne({ email })) return res.status(409).json({ message: "An account with this email already exists." });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: tokenFor(user), user: safe(user) });
  } catch { res.status(500).json({ message: "Could not create account." }); }
});
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || "").toLowerCase() });
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password))) return res.status(401).json({ message: "Email or password is incorrect." });
  res.json({ token: tokenFor(user), user: safe(user) });
});
router.get("/me", requireAuth, (req, res) => res.json({ user: req.user }));
export default router;
