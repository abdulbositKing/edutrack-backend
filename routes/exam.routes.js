const express = require("express");

const {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
} = require("../controllers/exam.controller");

const validate = require("../middlewares/validate");

const {
  createExamSchema,
  updateExamSchema,
} = require("../validations/exam.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exam management
 */

/**
 * @swagger
 * /api/exams:
 *   post:
 *     summary: Create a new exam
 *     tags: [Exams]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseId
 *               - groupId
 *               - title
 *               - date
 *             properties:
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               groupId:
 *                 type: integer
 *                 example: 1
 *               title:
 *                 type: string
 *                 example: English Midterm Exam
 *               description:
 *                 type: string
 *                 example: First semester midterm exam
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-20"
 *               maxScore:
 *                 type: integer
 *                 example: 100
 *               status:
 *                 type: string
 *                 enum: [scheduled, completed, cancelled]
 *                 example: scheduled
 *     responses:
 *       201:
 *         description: Exam created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createExamSchema), createExam);

/**
 * @swagger
 * /api/exams:
 *   get:
 *     summary: Get all exams
 *     tags: [Exams]
 *     responses:
 *       200:
 *         description: All exams
 *       500:
 *         description: Server error
 */
router.get("/", getExams);

/**
 * @swagger
 * /api/exams/{id}:
 *   get:
 *     summary: Get exam by ID
 *     tags: [Exams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Exam found
 *       404:
 *         description: Exam not found
 */
router.get("/:id", getExamById);

/**
 * @swagger
 * /api/exams/{id}:
 *   put:
 *     summary: Update exam
 *     tags: [Exams]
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
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               groupId:
 *                 type: integer
 *                 example: 1
 *               title:
 *                 type: string
 *                 example: Final Exam
 *               description:
 *                 type: string
 *                 example: Final course examination
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-09-01"
 *               maxScore:
 *                 type: integer
 *                 example: 100
 *               status:
 *                 type: string
 *                 enum: [scheduled, completed, cancelled]
 *                 example: completed
 *     responses:
 *       200:
 *         description: Exam updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Exam not found
 */
router.put("/:id", validate(updateExamSchema), updateExam);

/**
 * @swagger
 * /api/exams/{id}:
 *   delete:
 *     summary: Delete exam
 *     tags: [Exams]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Exam deleted successfully
 *       404:
 *         description: Exam not found
 */
router.delete("/:id", deleteExam);

module.exports = router;
