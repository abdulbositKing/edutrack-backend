const Joi = require("joi");

const createAttendanceSchema = Joi.object({
  lessonId: Joi.number().integer().positive().required(),

  studentId: Joi.number().integer().positive().required(),

  status: Joi.string().valid("present", "absent", "late", "excused").required(),

  note: Joi.string().max(500).allow("", null),
});

const updateAttendanceSchema = Joi.object({
  lessonId: Joi.number().integer().positive(),

  studentId: Joi.number().integer().positive(),

  status: Joi.string().valid("present", "absent", "late", "excused"),

  note: Joi.string().max(500).allow("", null),
}).min(1);

module.exports = {
  createAttendanceSchema,
  updateAttendanceSchema,
};
