import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";

import userRoutes from "./routes/userRoutes.mjs";
import productRoutes from "./routes/productRoutes.mjs";
import orderRoutes from "./routes/orderRoutes.mjs";

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const port = process.env.PORT || 3001;
const mongoUri = process.env.MONGO_URI;

async function startServer() {
  try {
    console.log("Connecting to the database...");
    await mongoose.connect(mongoUri);
    console.log("Connected to the database!");
    app.listen(port, () => {
      console.log(`Server running at port: ${port}!`);
    });
  } catch (error) {
    console.error("Failed to connect to the database!", error);
    process.exit(1);
  }
}

startServer();

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
