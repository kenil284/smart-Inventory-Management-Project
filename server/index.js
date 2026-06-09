const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { default: inventoryRouter } = require("./route/inventory.route");
const { default: adminRouter } = require("./route/admin.route");


require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());




// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// connect DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

  app.use("/api/inventory",inventoryRouter);
  app.use("/api/admin",adminRouter);

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

