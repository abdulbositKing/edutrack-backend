const express = require("express");

const {
  createLesson,
  getLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
} = require("../controllers/lesson.controller");

const validate = require("../middlewares/validate");

const {
  createLessonSchema,
  updateLessonSchema,
} = require("../validations/lesson.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Lessons
 *   description: Lesson management
 */

/**
 * @swagger
 * /api/lessons:
 *   post:
 *     summary: Create a new lesson
 *     tags: [Lessons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - groupId
 *               - teacherId
 *               - courseId
 *               - topic
 *               - date
 *               - startTime
 *               - endTime
 *             properties:
 *               groupId:
 *                 type: integer
 *                 example: 1
 *               teacherId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               topic:
 *                 type: string
 *                 example: React Hooks
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-12"
 *               startTime:
 *                 type: string
 *                 example: "14:00"
 *               endTime:
 *                 type: string
 *                 example: "16:00"
 *               room:
 *                 type: string
 *                 example: "204"
 *               status:
 *                 type: string
 *                 enum: [scheduled, completed, cancelled]
 *                 example: scheduled
 *     responses:
 *       201:
 *         description: Lesson created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createLessonSchema), createLesson);

/**
 * @swagger
 * /api/lessons:
 *   get:
 *     summary: Get all lessons
 *     tags: [Lessons]
 *     responses:
 *       200:
 *         description: All lessons
 *       500:
 *         description: Server error
 */
router.get("/", getLessons);

/**
 * @swagger
 * /api/lessons/{id}:
 *   get:
 *     summary: Get lesson by ID
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Lesson found
 *       404:
 *         description: Lesson not found
 */
router.get("/:id", getLessonById);

/**
 * @swagger
 * /api/lessons/{id}:
 *   put:
 *     summary: Update lesson
 *     tags: [Lessons]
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
 *               groupId:
 *                 type: integer
 *                 example: 1
 *               teacherId:
 *                 type: integer
 *                 example: 1
 *               courseId:
 *                 type: integer
 *                 example: 1
 *               topic:
 *                 type: string
 *                 example: JavaScript Arrays
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-13"
 *               startTime:
 *                 type: string
 *                 example: "14:00"
 *               endTime:
 *                 type: string
 *                 example: "16:00"
 *               room:
 *                 type: string
 *                 example: "205"
 *               status:
 *                 type: string
 *                 enum: [scheduled, completed, cancelled]
 *                 example: completed
 *     responses:
 *       200:
 *         description: Lesson updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Lesson not found
 */
router.put("/:id", validate(updateLessonSchema), updateLesson);

/**
 * @swagger
 * /api/lessons/{id}:
 *   delete:
 *     summary: Delete lesson
 *     tags: [Lessons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Lesson deleted successfully
 *       404:
 *         description: Lesson not found
 */
router.delete("/:id", deleteLesson);

module.exports = router;
