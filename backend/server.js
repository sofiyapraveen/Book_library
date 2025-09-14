import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { PORT, mongoDBURL } from "./config.js";
import routes from "./routes/index.js"; // 👈 yaha se combined routes aayenge

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/", routes);

// MongoDB Connection + Server Start
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ DB Connection Failed:", err.message));
