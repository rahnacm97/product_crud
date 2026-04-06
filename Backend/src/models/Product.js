import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  status: {
    type: String,
    enum: ["In-stock", "Sold-out"],
    default: "In-stock",
  },
  description: String,
});
export default mongoose.model("Product", ProductSchema);
