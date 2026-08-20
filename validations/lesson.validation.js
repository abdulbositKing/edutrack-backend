const Joi = require("joi");

const createLessonSchema = Joi.object({
  groupId: Joi.number().integer().positive().required(),

  teacherId: Joi.number().integer().positive().required(),

  courseId: Joi.number().integer().positive().required(),

  topic: Joi.string().min(2).max(200).required(),

  date: Joi.date().iso().required(),

  startTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),

  endTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required(),

  room: Joi.string().max(50).allow("", null),

  status: Joi.string()
    .valid("scheduled", "completed", "cancelled")
    .default("scheduled"),
});

const updateLessonSchema = Joi.object({
  groupId: Joi.number().integer().positive(),

  teacherId: Joi.number().integer().positive(),

  courseId: Joi.number().integer().positive(),

  topic: Joi.string().min(2).max(200),

  date: Joi.date().iso(),

  startTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/),

  endTime: Joi.string().pattern(/^([01]\d|2[0-3]):([0-5]\d)$/),

  room: Joi.string().max(50).allow("", null),

  status: Joi.string().valid("scheduled", "completed", "cancelled"),
}).min(1);

module.exports = {
  createLessonSchema,
  updateLessonSchema,
};
