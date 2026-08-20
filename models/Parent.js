const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Parent = sequelize.define(
  "Parent",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    phone: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    relation: {
      type: DataTypes.ENUM("father", "mother", "guardian"),
      allowNull: true,
      defaultValue: "father",
    },

    address: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active",
    },
  },
  {
    tableName: "parents",
    timestamps: true,
  },
);

module.exports = Parent;
