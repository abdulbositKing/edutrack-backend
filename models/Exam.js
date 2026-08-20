const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Exam = sequelize.define(
  "Exam",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    maxScore: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 100,
    },

    status: {
      type: DataTypes.ENUM(
        "scheduled",
        "completed",
        "cancelled"
      ),
      defaultValue: "scheduled",
    },
  },
  {
    tableName: "exams",
    timestamps: true,
  }
);

module.exports = Exam;