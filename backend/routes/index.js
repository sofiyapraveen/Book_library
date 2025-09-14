import express from "express";
import booksRoute from "./booksRoute.js";
import authRoute from "./AuthRouter.js";

const router = express.Router();

// Default route
router.get("/", (req, res) => {
  res.status(200).send("📚 Welcome To Book Store API (MERN Stack)");
});

// Books routes
router.use("/books", booksRoute);

// Auth routes
router.use("/auth", authRoute);

export default router;
