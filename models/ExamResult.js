const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ExamResult = sequelize.define(
  "ExamResult",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    examId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    percentage: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("passed", "failed"),
      allowNull: false,
    },

    note: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "exam_results",
    timestamps: true,
  },
);

module.exports = ExamResult;
