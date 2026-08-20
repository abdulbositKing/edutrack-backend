const { GroupStudent, Student, Group } = require("../models");

const addStudentToGroup = async (data) => {
  const student = await Student.findByPk(data.studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const group = await Group.findByPk(data.groupId);

  if (!group) {
    throw new Error("Group not found");
  }

  const existing = await GroupStudent.findOne({
    where: {
      studentId: data.studentId,
      groupId: data.groupId,
    },
  });

  if (existing) {
    throw new Error("Student is already in this group");
  }

  return await GroupStudent.create(data);
};

const getAllGroupStudents = async () => {
  return await GroupStudent.findAll({
    include: [
      {
        model: Student,
        as: "student",
      },
      {
        model: Group,
        as: "group",
      },
    ],
    order: [["id", "DESC"]],
  });
};

const getGroupStudentById = async (id) => {
  const groupStudent = await GroupStudent.findByPk(id, {
    include: [
      {
        model: Student,
        as: "student",
      },
      {
        model: Group,
        as: "group",
      },
    ],
  });

  if (!groupStudent) {
    throw new Error("Group student not found");
  }

  return groupStudent;
};

const updateGroupStudent = async (id, data) => {
  const groupStudent = await GroupStudent.findByPk(id);

  if (!groupStudent) {
    throw new Error("Group student not found");
  }

  const studentId = data.studentId || groupStudent.studentId;
  const groupId = data.groupId || groupStudent.groupId;

  const student = await Student.findByPk(studentId);

  if (!student) {
    throw new Error("Student not found");
  }

  const group = await Group.findByPk(groupId);

  if (!group) {
    throw new Error("Group not found");
  }

  const existing = await GroupStudent.findOne({
    where: {
      studentId,
      groupId,
    },
  });

  if (existing && existing.id !== Number(id)) {
    throw new Error("Student is already in this group");
  }

  await groupStudent.update(data);

  return await getGroupStudentById(id);
};

const removeStudentFromGroup = async (id) => {
  const groupStudent = await GroupStudent.findByPk(id);

  if (!groupStudent) {
    throw new Error("Group student not found");
  }

  await groupStudent.destroy();

  return true;
};

module.exports = {
  addStudentToGroup,
  getAllGroupStudents,
  getGroupStudentById,
  updateGroupStudent,
  removeStudentFromGroup,
};
