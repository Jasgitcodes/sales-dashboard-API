import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();