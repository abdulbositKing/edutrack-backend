const groupStudentService = require("../services/groupStudent.service");

const addStudentToGroup = async (req, res) => {
  try {
    const data = await groupStudentService.addStudentToGroup(req.body);

    res.status(201).json({
      success: true,
      message: "Student added to group successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getGroupStudents = async (req, res) => {
  try {
    const data = await groupStudentService.getAllGroupStudents();

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getGroupStudentById = async (req, res) => {
  try {
    const data = await groupStudentService.getGroupStudentById(req.params.id);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const updateGroupStudent = async (req, res) => {
  try {
    const data = await groupStudentService.updateGroupStudent(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: "Student group updated successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const removeStudentFromGroup = async (req, res) => {
  try {
    await groupStudentService.removeStudentFromGroup(req.params.id);

    res.status(200).json({
      success: true,
      message: "Student removed from group successfully",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addStudentToGroup,
  getGroupStudents,
  getGroupStudentById,
  updateGroupStudent,
  removeStudentFromGroup,
};
