const express = require("express");
const Loan = require("../models/Loan");
const Book = require("../models/Book");
const { authMiddleware, requireAdmin } = require("../middleware/auth");
const router = express.Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const where = {};
  if (req.user.role !== "admin") where.userId = req.user.id;
  const loans = await Loan.findAll({ where, include: ["User", "Book"] });
  res.json(loans);
});

router.post("/", async (req, res) => {
  const { bookId, dueDate } = req.body;
  const book = await Book.findByPk(bookId);
  if (!book) return res.status(404).json({ message: "Libro no encontrado" });
  if (book.availableCopies <= 0) return res.status(400).json({ message: "No hay copias disponibles" });

  const loan = await Loan.create({ userId: req.user.id, bookId, dueDate, status: "activo" });
  book.availableCopies -= 1;
  await book.save();

  res.status(201).json(loan);
});

router.put("/:id/return", async (req, res) => {
  const loan = await Loan.findByPk(req.params.id);
  if (!loan) return res.status(404).json({ message: "Préstamo no encontrado" });
  if (req.user.role !== "admin" && loan.userId !== req.user.id) return res.status(403).json({ message: "Acceso denegado" });
  if (loan.status === "devuelto") return res.status(400).json({ message: "Préstamo ya devuelto" });

  loan.returnDate = new Date();
  loan.status = "devuelto";
  if (new Date(loan.dueDate) < new Date()) loan.status = "retrasado";
  await loan.save();

  const book = await Book.findByPk(loan.bookId);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }

  res.json(loan);
});

router.get("/report", requireAdmin, async (req, res) => {
  const totalLoans = await Loan.count();
  const activeLoans = await Loan.count({ where: { status: "activo" } });
  const returnedLoans = await Loan.count({ where: { status: "devuelto" } });
  const overdueLoans = await Loan.count({ where: { status: "retrasado" } });

  res.json({ totalLoans, activeLoans, returnedLoans, overdueLoans });
});

module.exports = router;
