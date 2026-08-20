const Joi = require("joi");

const createTeacherSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),

  lastName: Joi.string().min(2).max(50).required(),

  phone: Joi.string().min(9).max(20).required(),

  email: Joi.string().email().required(),

  specialization: Joi.string().min(2).max(100).required(),

  experience: Joi.number().integer().min(0).max(50).required(),

  salary: Joi.number().min(0).required(),

  status: Joi.string().valid("active", "inactive").default("active"),
});

const updateTeacherSchema = Joi.object({
  firstName: Joi.string().min(2).max(50),

  lastName: Joi.string().min(2).max(50),

  phone: Joi.string().min(9).max(20),

  email: Joi.string().email(),

  specialization: Joi.string().min(2).max(100),

  experience: Joi.number().integer().min(0).max(50),

  salary: Joi.number().min(0),

  status: Joi.string().valid("active", "inactive"),
}).min(1);

module.exports = {
  createTeacherSchema,
  updateTeacherSchema,
};
