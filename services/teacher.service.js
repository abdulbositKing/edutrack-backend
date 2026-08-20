const { Teacher, User } = require("../models");
const bcrypt = require("bcrypt");

const createTeacher = async (data) => {
  const sanitizeName = (data.firstName || "teacher").toLowerCase().replace(/[^a-z0-9]/g, "");
  const email = data.email?.trim() || `${sanitizeName}@educontrol.uz`;

  const existingTeacher = await Teacher.findOne({ where: { email } });
  if (existingTeacher) {
    throw new Error("Ushbu email bilan o'qituvchi allaqachon mavjud!");
  }

  const teacher = await Teacher.create({
    ...data,
    email,
  });

  const existingUser = await User.findOne({ where: { email } });
  if (!existingUser) {
    const hashedPassword = await bcrypt.hash(data.password || "123456", 10);
    await User.create({
      name: `${data.firstName || ""} ${data.lastName || ""}`.trim() || "Teacher",
      email,
      password: hashedPassword,
      role: "teacher",
    });
  }

  return teacher;
};

const getAllTeachers = async () => {
  return await Teacher.findAll({
    order: [["id", "DESC"]],
  });
};

const getTeacherById = async (id) => {
  const teacher = await Teacher.findByPk(id);

  if (!teacher) {
    throw new Error("Teacher not found");
  }

  return teacher;
};

const updateTeacher = async (id, data) => {
  const teacher = await Teacher.findByPk(id);

  if (!teacher) {
    throw new Error("Teacher not found");
  }

  if (data.email && data.email !== teacher.email) {
    const existingTeacher = await Teacher.findOne({
      where: {
        email: data.email,
      },
    });

    if (existingTeacher) {
      throw new Error("Email already exists");
    }
  }

  await teacher.update(data);

  return teacher;
};

const deleteTeacher = async (id) => {
  const teacher = await Teacher.findByPk(id);

  if (!teacher) {
    throw new Error("Teacher not found");
  }

  await teacher.destroy();

  return true;
};

module.exports = {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
};
