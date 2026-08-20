const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Attendance = sequelize.define(
  "Attendance",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    lessonId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("present", "absent", "late", "excused"),
      allowNull: false,
    },

    note: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "attendances",
    timestamps: true,
  },
);

module.exports = Attendance;
