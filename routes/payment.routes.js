const express = require("express");

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
} = require("../controllers/payment.controller");

const validate = require("../middlewares/validate");

const {
  createPaymentSchema,
  updatePaymentSchema,
} = require("../validations/payment.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Payment management
 */

/**
 * @swagger
 * /api/payments:
 *   post:
 *     summary: Create payment
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - courseId
 *               - amount
 *               - paymentDate
 *               - paymentMethod
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               amount:
 *                 type: number
 *                 example: 350000
 *               paymentDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-11"
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, card, transfer]
 *                 example: card
 *               status:
 *                 type: string
 *                 enum: [paid, pending, cancelled]
 *                 example: paid
 *               note:
 *                 type: string
 *                 example: August payment
 *     responses:
 *       201:
 *         description: Payment created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createPaymentSchema), createPayment);

/**
 * @swagger
 * /api/payments:
 *   get:
 *     summary: Get all payments
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: All payments
 *       500:
 *         description: Server error
 */
router.get("/", getPayments);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: Get payment by ID
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Payment found
 *       404:
 *         description: Payment not found
 */
router.get("/:id", getPaymentById);

/**
 * @swagger
 * /api/payments/{id}:
 *   put:
 *     summary: Update payment
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               amount:
 *                 type: number
 *                 example: 400000
 *               paymentDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-15"
 *               paymentMethod:
 *                 type: string
 *                 enum: [cash, card, transfer]
 *                 example: transfer
 *               status:
 *                 type: string
 *                 enum: [paid, pending, cancelled]
 *                 example: paid
 *               note:
 *                 type: string
 *                 example: Updated payment
 *     responses:
 *       200:
 *         description: Payment updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Payment not found
 */
router.put("/:id", validate(updatePaymentSchema), updatePayment);

/**
 * @swagger
 * /api/payments/{id}:
 *   delete:
 *     summary: Delete payment
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Payment deleted successfully
 *       404:
 *         description: Payment not found
 */
router.delete("/:id", deletePayment);

module.exports = router;
