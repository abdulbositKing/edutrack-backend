const { Group, Teacher, Course } = require("../models");

const createGroup = async (data) => {
  const teacher = await Teacher.findByPk(data.teacherId);

  if (!teacher) {
    throw new Error("Teacher not found");
  }

  const course = await Course.findByPk(data.courseId);

  if (!course) {
    throw new Error("Course not found");
  }

  return await Group.create(data);
};

const getAllGroups = async () => {
  return await Group.findAll({
    include: [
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
    order: [["id", "DESC"]],
  });
};

const getGroupById = async (id) => {
  const group = await Group.findByPk(id, {
    include: [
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

  if (!group) {
    throw new Error("Group not found");
  }

  return group;
};

const updateGroup = async (id, data) => {
  const group = await Group.findByPk(id);

  if (!group) {
    throw new Error("Group not found");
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

  await group.update(data);

  return await getGroupById(id);
};

const deleteGroup = async (id) => {
  const group = await Group.findByPk(id);

  if (!group) {
    throw new Error("Group not found");
  }

  await group.destroy();

  return true;
};

module.exports = {
  createGroup,
  getAllGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
};
