const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const { authMiddleware, requireAdmin } = require("../middleware/auth");
const router = express.Router();

router.use(authMiddleware);

router.get("/", requireAdmin, async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password"] } });
  res.json(users);
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  if (req.user.role !== "admin" && req.user.id.toString() !== id) {
    return res.status(403).json({ message: "Acceso denegado" });
  }
  const user = await User.findByPk(id, { attributes: { exclude: ["password"] } });
  if (!user) return res.status(404).json({ message: "Usuario no existe" });
  res.json(user);
});

router.post("/", requireAdmin, async (req, res) => {
  const { username, password, email, fullName, role } = req.body;
  if (!username || !password) return res.status(400).json({ message: "username y password requeridos" });
  const exists = await User.findOne({ where: { username } });
  if (exists) return res.status(409).json({ message: "Usuario ya existe" });

  const hash = await bcrypt.hash(password, 10);
  const newUser = await User.create({ username, password: hash, email, fullName, role: role || "usuario" });
  res.status(201).json({ id: newUser.id, username: newUser.username, email, fullName, role: newUser.role });
});

router.put("/:id", async (req, res) => {
  const id = req.params.id;
  if (req.user.role !== "admin" && req.user.id.toString() !== id) return res.status(403).json({ message: "Acceso denegado" });

  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ message: "Usuario no existe" });

  const { email, fullName, password, role } = req.body;
  if (password) user.password = await bcrypt.hash(password, 10);
  if (email) user.email = email;
  if (fullName) user.fullName = fullName;
  if (role && req.user.role === "admin") user.role = role;
  await user.save();

  const output = user.toJSON();
  delete output.password;
  res.json(output);
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: "Usuario no existe" });
  await user.destroy();
  res.json({ message: "Usuario eliminado" });
});

module.exports = router;
