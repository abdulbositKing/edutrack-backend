const Joi = require("joi");

const createGroupSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  teacherId: Joi.number().integer().positive().required(),

  courseId: Joi.number().integer().positive().required(),

  room: Joi.string().max(50).allow("", null),

  startTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),

  endTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),

  days: Joi.string().min(2).max(100).required(),

  maxStudents: Joi.number().integer().min(1).max(100).default(15),

  status: Joi.string().valid("active", "inactive").default("active"),
});

const updateGroupSchema = Joi.object({
  name: Joi.string().min(2).max(100),

  teacherId: Joi.number().integer().positive(),

  courseId: Joi.number().integer().positive(),

  room: Joi.string().max(50).allow("", null),

  startTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/),

  endTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/),

  days: Joi.string().min(2).max(100),

  maxStudents: Joi.number().integer().min(1).max(100),

  status: Joi.string().valid("active", "inactive"),
}).min(1);

module.exports = {
  createGroupSchema,
  updateGroupSchema,
};
