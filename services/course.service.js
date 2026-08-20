const { Course } = require("../models");

const createCourse = async (data) => {
  return await Course.create(data);
};

const getAllCourses = async () => {
  return await Course.findAll({
    order: [["id", "DESC"]],
  });
};

const getCourseById = async (id) => {
  const course = await Course.findByPk(id);

  if (!course) {
    throw new Error("Course not found");
  }

  return course;
};

const updateCourse = async (id, data) => {
  const course = await Course.findByPk(id);

  if (!course) {
    throw new Error("Course not found");
  }

  await course.update(data);

  return course;
};

const deleteCourse = async (id) => {
  const course = await Course.findByPk(id);

  if (!course) {
    throw new Error("Course not found");
  }

  await course.destroy();

  return true;
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
