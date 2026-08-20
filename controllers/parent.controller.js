const parentService = require("../services/parent.service");

const createParent = async (req, res) => {
  try {
    const parent = await parentService.createParent(req.body);

    res.status(201).json({
      success: true,
      message: "Parent created successfully",
      data: parent,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getParents = async (req, res) => {
  try {
    const parents = await parentService.getAllParents();

    res.status(200).json({
      success: true,
      count: parents.length,
      data: parents,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getParentById = async (req, res) => {
  try {
    const parent = await parentService.getParentById(req.params.id);

    res.status(200).json({
      success: true,
      data: parent,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const updateParent = async (req, res) => {
  try {
    const parent = await parentService.updateParent(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Parent updated successfully",
      data: parent,
    });
  } catch (error) {
    const statusCode = error.message.toLowerCase().includes("not found") ? 404 : 400;
    res.status(statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteParent = async (req, res) => {
  try {
    await parentService.deleteParent(req.params.id);

    res.status(200).json({
      success: true,
      message: "Parent deleted successfully",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createParent,
  getParents,
  getParentById,
  updateParent,
  deleteParent,
};
