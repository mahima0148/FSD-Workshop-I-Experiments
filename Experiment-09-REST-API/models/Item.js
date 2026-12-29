const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: "general", trim: true },
    quantity: { type: Number, default: 1, min: 0 },
    price: { type: Number, required: true, min: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
