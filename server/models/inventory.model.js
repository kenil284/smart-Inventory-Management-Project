const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({

  name: { type: String, required: true },

  sku: { type: String, required: true, unique: true },

  category: {
    type: String,
    enum: [
      "Electronics",
      "Clothing",
      "Food & Beverage",
      "Office Supplies",
      "Raw Materials",
      "Packaging",
    ],
    required: true,
  },

  brand: { type: String },

  description: { type: String },

  status: { type: String, enum: ["In Stock", "Low Stock", "Out of Stock"], default: "In Stock" },

  quantity: { type: Number, default: 0 },

  minStockLevel: { type: Number, default: 10 },

  costPrice: { type: Number, required: true },

  sellingPrice: { type: Number, required: true },

  supplier: {
    name: String,
    contact: String,
    email: String,
  },

  location: { type: String },

  createdBy: { type: String },

  updatedBy: {
    id: String,
    name: String,
    role: String,
    employeeId: String
  }
},
  { timestamps: true }
);

module.exports = mongoose.model("inventory", inventorySchema);