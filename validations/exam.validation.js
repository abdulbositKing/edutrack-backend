const Joi = require("joi");

const createExamSchema = Joi.object({
  courseId: Joi.number().integer().positive().required(),

  groupId: Joi.number().integer().positive().required(),

  title: Joi.string().min(2).max(200).required(),

  description: Joi.string().max(1000).allow("", null),

  date: Joi.date().iso().required(),

  maxScore: Joi.number().integer().positive().default(100),

  status: Joi.string()
    .valid("scheduled", "completed", "cancelled")
    .default("scheduled"),
});

const updateExamSchema = Joi.object({
  courseId: Joi.number().integer().positive(),

  groupId: Joi.number().integer().positive(),

  title: Joi.string().min(2).max(200),

  description: Joi.string().max(1000).allow("", null),

  date: Joi.date().iso(),

  maxScore: Joi.number().integer().positive(),

  status: Joi.string().valid("scheduled", "completed", "cancelled"),
}).min(1);

module.exports = {
  createExamSchema,
  updateExamSchema,
};
