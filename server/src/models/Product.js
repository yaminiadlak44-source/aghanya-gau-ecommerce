import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  nameHi: String, description: String, category: { type: String, default: "Gau Products" },
  price: { type: Number, required: true, min: 0 }, image: String,
  stock: { type: Number, default: 50 }, featured: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model("Product", productSchema);
