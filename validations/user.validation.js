const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),

  email: Joi.string().email().required(),

  password: Joi.string().min(6).max(100).required(),

  role: Joi.string()
    .valid("admin", "teacher", "parent", "student")
    .default("student"),
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(2).max(50),

  email: Joi.string().email(),

  password: Joi.string().min(6).max(100),

  role: Joi.string().valid("admin", "teacher", "parent", "student"),
}).min(1);

const loginUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

module.exports = {
  createUserSchema,
  updateUserSchema,
  loginUserSchema,
};
