const { Student, Parent, User } = require("../models");
const bcrypt = require("bcrypt");

const createStudent = async (data) => {
  const sanitizeName = (data.firstName || "student").toLowerCase().replace(/[^a-z0-9]/g, "");
  const email = data.email?.trim() || `${sanitizeName}@educontrol.uz`;

  const student = await Student.create({
    ...data,
    email,
  });

  const existingUser = await User.findOne({ where: { email } });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash(data.password || "123456", 10);
    await User.create({
      name: `${data.firstName || ""} ${data.lastName || ""}`.trim() || "Student",
      email,
      password: hashedPassword,
      role: "student",
    });
  }

  return student;
};

const getAllStudents = async () => {
  return await Student.findAll({
    include: [
      {
        model: Parent,
        as: "parent",
        attributes: [
          "id",
          "firstName",
          "lastName",
          "phone",
          "email",
          "relation",
        ],
      },
    ],
    order: [["id", "DESC"]],
  });
};

const getStudentById = async (id) => {
  const student = await Student.findByPk(id, {
    include: [
      {
        model: Parent,
        as: "parent",
        attributes: [
          "id",
          "firstName",
          "lastName",
          "phone",
          "email",
          "relation",
        ],
      },
    ],
  });

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
};

const updateStudent = async (id, data) => {
  const student = await Student.findByPk(id);

  if (!student) {
    throw new Error("Student not found");
  }

  await student.update(data);

  return student;
};

const deleteStudent = async (id) => {
  const student = await Student.findByPk(id);

  if (!student) {
    throw new Error("Student not found");
  }

  await student.destroy();

  return true;
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
