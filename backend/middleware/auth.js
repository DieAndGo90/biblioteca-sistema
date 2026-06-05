const User = require("../models/User");

async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return res.status(401).json({ message: "Credenciales no enviadas" });
  }

  const base64 = authHeader.split(" ")[1];
  const [username, password] = Buffer.from(base64, "base64").toString().split(":");

  if (!username || !password) return res.status(401).json({ message: "Credenciales inválidas" });

  const user = await User.findOne({ where: { username } });
  if (!user) return res.status(401).json({ message: "Usuario no encontrado" });

  const bcrypt = require("bcrypt");
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Contraseña incorrecta" });

  req.user = user;
  next();
}

function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ message: "Acceso denegado" });
  }
  next();
}

module.exports = { authMiddleware, requireAdmin };
