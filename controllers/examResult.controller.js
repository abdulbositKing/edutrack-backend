const examResultService = require("../services/examResult.service");

const createExamResult = async (req, res) => {
  try {
    const result = await examResultService.createExamResult(req.body);

    res.status(201).json({
      success: true,
      message: "Exam result created successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getExamResults = async (req, res) => {
  try {
    const results = await examResultService.getAllExamResults();

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getExamResultById = async (req, res) => {
  try {
    const result = await examResultService.getExamResultById(req.params.id);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

const updateExamResult = async (req, res) => {
  try {
    const result = await examResultService.updateExamResult(
      req.params.id,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: "Exam result updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteExamResult = async (req, res) => {
  try {
    await examResultService.deleteExamResult(req.params.id);

    res.status(200).json({
      success: true,
      message: "Exam result deleted successfully",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createExamResult,
  getExamResults,
  getExamResultById,
  updateExamResult,
  deleteExamResult,
};
