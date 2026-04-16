const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const path = require('path');
require('dotenv').config();

const app = express();
const port = 5000;

const dbURI = process.env.MONGODB_URI;
    
mongoose.connect(dbURI)
  .then(() => {
    console.log("Connected to MongoDB Atlas successfully!");
  })
  .catch((err) => {
    console.error("Connection error:", err);
  });

app.use(cors());
app.use(express.json());

app.use("/health", (req, res) => {
    return res.status(200).json({
        message: "ok"
    })
})

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});