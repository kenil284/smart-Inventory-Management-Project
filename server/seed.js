import { faker } from "@faker-js/faker";
import mongoose from "mongoose";
import inventory from "./models/inventory.model.js";


mongoose
  .connect("mongodb+srv://mortal_db_user:qBWhptSXXATtrlxj@cluster0.jlac5y6.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// 📦 Categories
const categories = [
  "Electronics",
  "Clothing",
  "Food & Beverage",
  "Office Supplies",
  "Raw Materials",
  "Packaging",
];

// 🏭 Locations
const locations = [
  "Warehouse A",
  "Warehouse B",
  "Warehouse C",
  "Warehouse D",
];

// 🔥 Generate Product
const generateProduct = (index) => {
  const quantity = faker.number.int({ min: 0, max: 200 });
  const minStockLevel = faker.number.int({ min: 5, max: 30 });

  // Status logic
  let status = "In Stock";
  if (quantity === 0) status = "Out of Stock";
  else if (quantity <= minStockLevel) status = "Low Stock";

  const costPrice = faker.number.int({ min: 50, max: 5000 });
  const sellingPrice = costPrice + faker.number.int({ min: 50, max: 2000 });

  return {
    name: faker.commerce.productName(),
    sku: `SKU-${index}-${faker.string.alphanumeric(5)}`, // unique SKU
    category: faker.helpers.arrayElement(categories),
    brand: faker.company.name(),
    description: faker.commerce.productDescription(),

    quantity,
    minStockLevel,
    costPrice,
    sellingPrice,
    status,

    supplier: {
      name: faker.company.name(),
      contact: faker.phone.number("9#########"),
      email: faker.internet.email(),
    },

    location: faker.helpers.arrayElement(locations),
    createdBy: "admin",
  };
};

// 🚀 Seed Function
const seedProducts = async () => {
  try {
    

    const products = [];

    for (let i = 1; i <= 250; i++) {
      products.push(generateProduct(i));
    }

    await inventory.insertMany(products);

    console.log("✅ 1000 Products Inserted Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();