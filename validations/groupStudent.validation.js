const Joi = require("joi");

const createGroupStudentSchema = Joi.object({
  studentId: Joi.number().integer().positive().required(),
  groupId: Joi.number().integer().positive().required(),
  joinedAt: Joi.date().iso().optional(),
});

const updateGroupStudentSchema = Joi.object({
  studentId: Joi.number().integer().positive(),
  groupId: Joi.number().integer().positive(),
  joinedAt: Joi.date().iso(),
}).min(1);

module.exports = {
  createGroupStudentSchema,
  updateGroupStudentSchema,
};
