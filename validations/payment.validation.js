const Joi = require("joi");

const createPaymentSchema = Joi.object({
  studentId: Joi.number().integer().positive().required(),

  courseId: Joi.number().integer().positive().required(),

  amount: Joi.number().positive().required(),

  paymentDate: Joi.date().iso().required(),

  paymentMethod: Joi.string().valid("cash", "card", "transfer").required(),

  status: Joi.string().valid("paid", "pending", "cancelled").default("paid"),

  note: Joi.string().max(500).allow("", null),
});

const updatePaymentSchema = Joi.object({
  studentId: Joi.number().integer().positive(),

  courseId: Joi.number().integer().positive(),

  amount: Joi.number().positive(),

  paymentDate: Joi.date().iso(),

  paymentMethod: Joi.string().valid("cash", "card", "transfer"),

  status: Joi.string().valid("paid", "pending", "cancelled"),

  note: Joi.string().max(500).allow("", null),
}).min(1);

module.exports = {
  createPaymentSchema,
  updatePaymentSchema,
};
