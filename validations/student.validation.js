const Joi = require("joi");

const createStudentSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),

  lastName: Joi.string().min(2).max(50).required(),

  phone: Joi.string().min(9).max(20).required(),

  dateOfBirth: Joi.date().iso().required(),

  gender: Joi.string().valid("male", "female").required(),

  address: Joi.string().max(200).allow("", null),

  status: Joi.string().valid("active", "inactive").default("active"),

  parentId: Joi.number().integer().positive().allow(null),
});

const updateStudentSchema = Joi.object({
  firstName: Joi.string().min(2).max(50),

  lastName: Joi.string().min(2).max(50),

  phone: Joi.string().min(9).max(20),

  dateOfBirth: Joi.date().iso(),

  gender: Joi.string().valid("male", "female"),

  address: Joi.string().max(200).allow("", null),

  status: Joi.string().valid("active", "inactive"),

  parentId: Joi.number().integer().positive().allow(null),
}).min(1);

module.exports = {
  createStudentSchema,
  updateStudentSchema,
};
