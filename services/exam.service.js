const { Exam, Course, Group } = require("../models");

const createExam = async (data) => {
  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  const group = await Group.findByPk(data.groupId);

  if (!group) {
    throw new Error("Group not found");
  }

  return await Exam.create(data);
};

const getAllExams = async () => {
  return await Exam.findAll({
    include: [
      {
        model: Course,
        as: "course",
      },
      {
        model: Group,
        as: "group",
      },
    ],
    order: [["date", "DESC"]],
  });
};

const getExamById = async (id) => {
  const exam = await Exam.findByPk(id, {
    include: [
      {
        model: Course,
        as: "course",
      },
      {
        model: Group,
        as: "group",
      },
    ],
  });

  if (!exam) {
    throw new Error("Exam not found");
  }

  return exam;
};

const updateExam = async (id, data) => {
  const exam = await Exam.findByPk(id);

  if (!exam) {
    throw new Error("Exam not found");
  }

  if (data.courseId) {
    const course = await Course.findByPk(data.courseId);

    if (!course) {
      throw new Error("Course not found");
    }
  }

  if (data.groupId) {
    const group = await Group.findByPk(data.groupId);

    if (!group) {
      throw new Error("Group not found");
    }
  }

  await exam.update(data);

  return await getExamById(id);
};

const deleteExam = async (id) => {
  const exam = await Exam.findByPk(id);

  if (!exam) {
    throw new Error("Exam not found");
  }

  await exam.destroy();

  return true;
};

module.exports = {
  createExam,
  getAllExams,
  getExamById,
  updateExam,
  deleteExam,
};
