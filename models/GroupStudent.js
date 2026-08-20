const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const GroupStudent = sequelize.define(
  "GroupStudent",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    joinedAt: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "group_students",
    timestamps: true,
  }
);

module.exports = GroupStudent;