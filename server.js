const express = require("express");
const next = require("next");
const mongoose = require("mongoose");
const cors = require("cors");

const dev = process.env.NODE_ENV !== "production";
const nextApp = next({ dev });
const handle = nextApp.getRequestHandler();

const port = Number(process.env.PORT) || 3000;

// Connect to MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/kbp_store")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// 1. User Schema & Model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  lastLogin: { type: Date, default: Date.now },
});
const User = mongoose.models.User || mongoose.model("User", userSchema);

// 2. Order Schema & Model
const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  customerAddress: { type: String, required: true },
  productBought: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
});
const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

nextApp.prepare().then(() => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Route: Save or Update User on Login
  app.post("/api/login", async (req, res) => {
    const { name, email, phone, address } = req.body;

    if (!name || !email || !phone || !address) {
      return res.status(400).json({ error: "All fields are required." });
    }

    try {
      const user = await User.findOneAndUpdate(
        { email },
        { name, email, phone, address, lastLogin: new Date() },
        { new: true, upsert: true }
      );
      res.status(200).json({ message: "User saved to database", user });
    } catch (error) {
      console.error("Login DB error:", error);
      res.status(500).json({ error: "Failed to save user." });
    }
  });

  // Route: Save Order on Checkout
  app.post("/api/orders", async (req, res) => {
    try {
      const newOrder = new Order(req.body);
      await newOrder.save();
      res.status(201).json({ message: "Order saved", order: newOrder });
    } catch (error) {
      console.error("Order DB error:", error);
      res.status(500).json({ error: "Failed to save order." });
    }
  });

  // Pass all other requests (pages, CSS, JS) to Next.js
  // Replace lines 81-83 with this:
  app.use((req, res) => {
    return handle(req, res);
  });
 

  app.listen(port, () => {
    console.log(`Frontend & API running together on http://localhost:${port}`);
  });
});
