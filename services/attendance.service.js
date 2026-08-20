const { Attendance, Lesson, Student } = require("../models");

const createAttendance = async (data) => {
  const lesson = await Lesson.findByPk(data.lessonId);

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const student = await Student.findByPk(data.studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const existing = await Attendance.findOne({
    where: {
      lessonId: data.lessonId,
      studentId: data.studentId,
    },
  });

  if (existing) {
    throw new Error(
      "Attendance for this student already exists for this lesson",
    );
  }

  return await Attendance.create(data);
};

const getAllAttendances = async () => {
  return await Attendance.findAll({
    include: [
      {
        model: Lesson,
        as: "lesson",
      },
      {
        model: Student,
        as: "student",
      },
    ],
    order: [["id", "DESC"]],
  });
};

const getAttendanceById = async (id) => {
  const attendance = await Attendance.findByPk(id, {
    include: [
      {
        model: Lesson,
        as: "lesson",
      },
      {
        model: Student,
        as: "student",
      },
    ],
  });

  if (!attendance) {
    throw new Error("Attendance not found");
  }

  return attendance;
};

const updateAttendance = async (id, data) => {
  const attendance = await Attendance.findByPk(id);

  if (!attendance) {
    throw new Error("Attendance not found");
  }

  const lessonId = data.lessonId || attendance.lessonId;
  const studentId = data.studentId || attendance.studentId;

  const lesson = await Lesson.findByPk(lessonId);

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  const student = await Student.findByPk(studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const existing = await Attendance.findOne({
    where: {
      lessonId,
      studentId,
    },
  });

  if (existing && existing.id !== Number(id)) {
    throw new Error(
      "Attendance for this student already exists for this lesson",
    );
  }

  await attendance.update(data);

  return await getAttendanceById(id);
};

const deleteAttendance = async (id) => {
  const attendance = await Attendance.findByPk(id);

  if (!attendance) {
    throw new Error("Attendance not found");
  }

  await attendance.destroy();

  return true;
};

module.exports = {
  createAttendance,
  getAllAttendances,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
};
