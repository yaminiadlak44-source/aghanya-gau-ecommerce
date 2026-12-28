import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, name: String, image: String, price: Number, quantity: Number }],
  address: { name: String, phone: String, line1: String, city: String, state: String, pincode: String },
  total: Number, status: { type: String, enum: ["placed","processing","shipped","delivered","cancelled"], default: "placed" }
}, { timestamps: true });
export default mongoose.model("Order", orderSchema);
