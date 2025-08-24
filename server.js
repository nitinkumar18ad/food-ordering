const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");
const mongoose = require("mongoose")
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database is connected..");
  } catch (error) {
    console.log(error);
  }
};

app.post("/api/order", async (req, res) => {
  const { name, email, phone, items } = req.body;
  try {
    await db.insertOrder({ name, email, phone, items });
    res.json({ message: "Order received!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to save order." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    connect();
    console.log(`Server running on port ${PORT}`)
});
