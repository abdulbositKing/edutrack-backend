const Joi = require("joi");

const createCourseSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),

  description: Joi.string().max(1000).allow("", null),

  duration: Joi.number().integer().min(1).max(60).required(),

  price: Joi.number().min(0).required(),

  level: Joi.string()
    .valid("beginner", "elementary", "intermediate", "advanced")
    .required(),

  status: Joi.string().valid("active", "inactive").default("active"),
});

const updateCourseSchema = Joi.object({
  name: Joi.string().min(2).max(100),

  description: Joi.string().max(1000).allow("", null),

  duration: Joi.number().integer().min(1).max(60),

  price: Joi.number().min(0),

  level: Joi.string().valid(
    "beginner",
    "elementary",
    "intermediate",
    "advanced",
  ),

  status: Joi.string().valid("active", "inactive"),
}).min(1);

module.exports = {
  createCourseSchema,
  updateCourseSchema,
};
