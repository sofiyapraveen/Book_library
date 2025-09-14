import express from "express";
import { Book } from "../models/bookModel.js";

const router = express.Router();

// ➕ Create Book
router.post("/", async (req, res) => {
  try {
    const { title, author, publishYear } = req.body;
    if (!title || !author || !publishYear) {
      return res.status(400).json({
        message: "Send all required fields: title, author, publishYear",
      });
    }

    const newBook = await Book.create({ title, author, publishYear });
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 📖 Get All Books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json({ count: books.length, data: books });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
