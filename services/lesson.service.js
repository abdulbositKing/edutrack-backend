const { Lesson, Group, Teacher, Course } = require("../models");

const createLesson = async (data) => {
  const group = await Group.findByPk(data.groupId);

  if (!group) {
    throw new Error("Group not found");
  }

  const teacher = await Teacher.findByPk(data.teacherId);

  if (!teacher) {
    throw new Error("Teacher not found");
  }

  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  return await Lesson.create(data);
};

const getAllLessons = async () => {
  return await Lesson.findAll({
    include: [
      {
        model: Group,
        as: "group",
        attributes: ["id", "name", "room"],
      },
      {
        model: Teacher,
        as: "teacher",
        attributes: ["id", "firstName", "lastName", "specialization"],
      },
      {
        model: Course,
        as: "course",
        attributes: ["id", "name", "level", "price"],
      },
    ],
    order: [["date", "DESC"]],
  });
};

const getLessonById = async (id) => {
  const lesson = await Lesson.findByPk(id, {
    include: [
      {
        model: Group,
        as: "group",
        attributes: ["id", "name", "room"],
      },
      {
        model: Teacher,
        as: "teacher",
        attributes: ["id", "firstName", "lastName", "specialization"],
      },
      {
        model: Course,
        as: "course",
        attributes: ["id", "name", "level", "price"],
      },
    ],
  });

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  return lesson;
};

const updateLesson = async (id, data) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  if (data.groupId) {
    const group = await Group.findByPk(data.groupId);

    if (!group) {
      throw new Error("Group not found");
    }
  }

  if (data.teacherId) {
    const teacher = await Teacher.findByPk(data.teacherId);

    if (!teacher) {
      throw new Error("Teacher not found");
    }
  }

  if (data.courseId) {
    const course = await Course.findByPk(data.courseId);

    if (!course) {
      throw new Error("Course not found");
    }
  }

  await lesson.update(data);

  return await getLessonById(id);
};

const deleteLesson = async (id) => {
  const lesson = await Lesson.findByPk(id);

  if (!lesson) {
    throw new Error("Lesson not found");
  }

  await lesson.destroy();

  return true;
};

module.exports = {
  createLesson,
  getAllLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
};
