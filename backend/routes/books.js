const express = require("express");
const Book = require("../models/Book");
const { authMiddleware, requireAdmin } = require("../middleware/auth");
const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const { search, genre, author } = req.query;
  const where = {};

  const { Op } = require("sequelize");
  if (search) where[Op.or] = [
    { title: { [Op.like]: `%${search}%` } },
    { author: { [Op.like]: `%${search}%` } },
    { description: { [Op.like]: `%${search}%` } },
  ];
  if (genre) where.genre = genre;
  if (author) where.author = author;

  const books = await Book.findAll({ where });
  res.json(books);
});

router.get("/:id", async (req, res) => {
  const book = await Book.findByPk(req.params.id);
  if (!book) return res.status(404).json({ message: "Libro no encontrado" });
  res.json(book);
});

router.post("/", requireAdmin, async (req, res) => {
  const { title, author, isbn, description, publicationYear, totalCopies, availableCopies, genre } = req.body;
  const book = await Book.create({ title, author, isbn, description, publicationYear, totalCopies: totalCopies || 1, availableCopies: availableCopies || totalCopies || 1, genre });
  res.status(201).json(book);
});

router.put("/:id", requireAdmin, async (req,res)=>{
  const book = await Book.findByPk(req.params.id);
  if (!book) return res.status(404).json({ message: "Libro no encontrado" });
  const previousTotalCopies = book.totalCopies || 0;
  const previousAvailableCopies = book.availableCopies || 0;
  Object.assign(book, req.body);
  if (req.body.totalCopies !== undefined && req.body.availableCopies === undefined) {
    const delta = Number(req.body.totalCopies) - previousTotalCopies;
    book.availableCopies = Math.max(0, previousAvailableCopies + delta);
  }
  await book.save();
  res.json(book);
});

router.delete("/:id", requireAdmin, async (req,res)=>{
  const book=await Book.findByPk(req.params.id);
  if(!book) return res.status(404).json({ message:"Libro no encontrado"});
  await book.destroy();
  res.json({ message:"Libro eliminado"});
});

module.exports = router;
