const { Payment, Student, Course } = require("../models");

const createPayment = async (data) => {
  const student = await Student.findByPk(data.studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  return await Payment.create(data);
};

const getAllPayments = async () => {
  return await Payment.findAll({
    include: [
      {
        model: Student,
        as: "student",
      },
      {
        model: Course,
        as: "course",
      },
    ],
    order: [["paymentDate", "DESC"]],
  });
};

const getPaymentById = async (id) => {
  const payment = await Payment.findByPk(id, {
    include: [
      {
        model: Student,
        as: "student",
      },
      {
        model: Course,
        as: "course",
      },
    ],
  });

  if (!payment) {
    throw new Error("Payment not found");
  }

  return payment;
};

const updatePayment = async (id, data) => {
  const payment = await Payment.findByPk(id);

  if (!payment) {
    throw new Error("Payment not found");
  }

  const studentId = data.studentId || payment.studentId;

  const courseId = data.courseId || payment.courseId;

  const student = await Student.findByPk(studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const course = await Course.findByPk(courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  await payment.update(data);

  return await getPaymentById(id);
};

const deletePayment = async (id) => {
  const payment = await Payment.findByPk(id);

  if (!payment) {
    throw new Error("Payment not found");
  }

  await payment.destroy();

  return true;
};

module.exports = {
  createPayment,
  getAllPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
};
