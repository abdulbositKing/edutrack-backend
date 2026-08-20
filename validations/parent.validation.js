const Joi = require("joi");

const createParentSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),

  lastName: Joi.string().min(2).max(50).required(),

  phone: Joi.string().min(9).max(20).required(),

  email: Joi.string().email().required(),

  relation: Joi.string().valid("father", "mother", "guardian").required(),

  address: Joi.string().max(200).allow("", null),

  status: Joi.string().valid("active", "inactive").default("active"),
});

const updateParentSchema = Joi.object({
  firstName: Joi.string().min(2).max(50),

  lastName: Joi.string().min(2).max(50),

  phone: Joi.string().min(9).max(20),

  email: Joi.string().email(),

  relation: Joi.string().valid("father", "mother", "guardian"),

  address: Joi.string().max(200).allow("", null),

  status: Joi.string().valid("active", "inactive"),
}).min(1);

module.exports = {
  createParentSchema,
  updateParentSchema,
};
