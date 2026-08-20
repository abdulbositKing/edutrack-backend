const { ExamResult, Exam, Student } = require("../models");

const createExamResult = async (data) => {
  const exam = await Exam.findByPk(data.examId);

  if (!exam) {
    throw new Error("Exam not found");
  }

  const student = await Student.findByPk(data.studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  if (data.score > exam.maxScore) {
    throw new Error(`Score cannot be greater than ${exam.maxScore}`);
  }

  const existing = await ExamResult.findOne({
    where: {
      examId: data.examId,
      studentId: data.studentId,
    },
  });

  if (existing) {
    throw new Error("This student already has a result for this exam");
  }

  const percentage = (data.score / exam.maxScore) * 100;

  const status = percentage >= 60 ? "passed" : "failed";

  return await ExamResult.create({
    examId: data.examId,
    studentId: data.studentId,
    score: data.score,
    percentage,
    status,
    note: data.note,
  });
};

const getAllExamResults = async () => {
  return await ExamResult.findAll({
    include: [
      {
        model: Exam,
        as: "exam",
      },
      {
        model: Student,
        as: "student",
      },
    ],
    order: [["id", "DESC"]],
  });
};

const getExamResultById = async (id) => {
  const result = await ExamResult.findByPk(id, {
    include: [
      {
        model: Exam,
        as: "exam",
      },
      {
        model: Student,
        as: "student",
      },
    ],
  });

  if (!result) {
    throw new Error("Exam result not found");
  }

  return result;
};

const updateExamResult = async (id, data) => {
  const result = await ExamResult.findByPk(id);

  if (!result) {
    throw new Error("Exam result not found");
  }

  const examId = data.examId || result.examId;
  const studentId = data.studentId || result.studentId;
  const score = data.score !== undefined ? data.score : result.score;

  const exam = await Exam.findByPk(examId);

  if (!exam) {
    throw new Error("Exam not found");
  }

  const student = await Student.findByPk(studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  if (score > exam.maxScore) {
    throw new Error(`Score cannot be greater than ${exam.maxScore}`);
  }

  const existing = await ExamResult.findOne({
    where: {
      examId,
      studentId,
    },
  });

  if (existing && existing.id !== Number(id)) {
    throw new Error("This student already has a result for this exam");
  }

  const percentage = (score / exam.maxScore) * 100;

  const status = percentage >= 60 ? "passed" : "failed";

  await result.update({
    ...data,
    examId,
    studentId,
    score,
    percentage,
    status,
  });

  return await getExamResultById(id);
};

const deleteExamResult = async (id) => {
  const result = await ExamResult.findByPk(id);

  if (!result) {
    throw new Error("Exam result not found");
  }

  await result.destroy();

  return true;
};

module.exports = {
  createExamResult,
  getAllExamResults,
  getExamResultById,
  updateExamResult,
  deleteExamResult,
};
