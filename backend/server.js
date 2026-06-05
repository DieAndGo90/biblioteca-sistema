const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./config/database");
const User = require("./models/User");
const Book = require("./models/Book");
const Loan = require("./models/Loan");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const bookRoutes = require("./routes/books");
const loanRoutes = require("./routes/loans");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/loans", loanRoutes);

async function init() {
  try {
    await db.authenticate();
    await db.sync({ alter: true });
    console.log("DB conectada y sincronizada");

    const adminExists = await User.findOne({ where: { username: "admin" } });
    if (!adminExists) {
      const bcrypt = require("bcrypt");
      const passwordHash = await bcrypt.hash("admin123", 10);
      await User.create({
        username: "admin",
        password: passwordHash,
        email: "admin@biblioteca.local",
        fullName: "Administrador",
        role: "admin",
      });
      console.log("Admin inicial creado: admin/admin123");
    }

    app.listen(PORT, () => {
      console.log(`Servidor ejecutando en http://localhost:${PORT}`);
    });
  } catch (e) {
    console.error("Error al iniciar servidor:", e);
  }
}

init();
