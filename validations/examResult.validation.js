const Joi = require("joi");

const createExamResultSchema = Joi.object({
  examId: Joi.number().integer().positive().required(),

  studentId: Joi.number().integer().positive().required(),

  score: Joi.number().integer().min(0).required(),

  note: Joi.string().max(500).allow("", null),
});

const updateExamResultSchema = Joi.object({
  examId: Joi.number().integer().positive(),

  studentId: Joi.number().integer().positive(),

  score: Joi.number().integer().min(0),

  note: Joi.string().max(500).allow("", null),
}).min(1);

module.exports = {
  createExamResultSchema,
  updateExamResultSchema,
};
