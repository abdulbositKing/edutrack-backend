const express = require("express");

const {
  createExamResult,
  getExamResults,
  getExamResultById,
  updateExamResult,
  deleteExamResult,
} = require("../controllers/examResult.controller");

const validate = require("../middlewares/validate");

const {
  createExamResultSchema,
  updateExamResultSchema,
} = require("../validations/examResult.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Exam Results
 *   description: Exam result management
 */

/**
 * @swagger
 * /api/exam-results:
 *   post:
 *     summary: Create exam result
 *     tags: [Exam Results]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - examId
 *               - studentId
 *               - score
 *             properties:
 *               examId:
 *                 type: integer
 *                 example: 1
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               score:
 *                 type: integer
 *                 example: 87
 *               note:
 *                 type: string
 *                 example: Good result
 *     responses:
 *       201:
 *         description: Exam result created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createExamResultSchema), createExamResult);

/**
 * @swagger
 * /api/exam-results:
 *   get:
 *     summary: Get all exam results
 *     tags: [Exam Results]
 *     responses:
 *       200:
 *         description: All exam results
 */
router.get("/", getExamResults);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   get:
 *     summary: Get exam result by ID
 *     tags: [Exam Results]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Exam result found
 *       404:
 *         description: Exam result not found
 */
router.get("/:id", getExamResultById);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   put:
 *     summary: Update exam result
 *     tags: [Exam Results]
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
 *               examId:
 *                 type: integer
 *                 example: 1
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               score:
 *                 type: integer
 *                 example: 95
 *               note:
 *                 type: string
 *                 example: Excellent
 *     responses:
 *       200:
 *         description: Exam result updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Exam result not found
 */
router.put("/:id", validate(updateExamResultSchema), updateExamResult);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   delete:
 *     summary: Delete exam result
 *     tags: [Exam Results]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Exam result deleted successfully
 *       404:
 *         description: Exam result not found
 */
router.delete("/:id", deleteExamResult);

module.exports = router;
