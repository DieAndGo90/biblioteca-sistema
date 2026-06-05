const { DataTypes } = require("sequelize");
const db = require("../config/database");

const User = db.define("User", {
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  fullName: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("admin", "usuario"), allowNull: false, defaultValue: "usuario" },
});

module.exports = User;
