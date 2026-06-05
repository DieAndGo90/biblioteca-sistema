const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Book = db.define("Book", {
  title: { type: DataTypes.STRING, allowNull: false },
  author: { type: DataTypes.STRING, allowNull: false },
  isbn: { type: DataTypes.STRING, unique: true, allowNull: false },
  description: { type: DataTypes.TEXT },
  publicationYear: { type: DataTypes.INTEGER },
  availableCopies: { type: DataTypes.INTEGER, defaultValue: 1, allowNull: false },
  totalCopies: { type: DataTypes.INTEGER, defaultValue: 1, allowNull: false },
  genre: { type: DataTypes.STRING },
});

module.exports = Book;
