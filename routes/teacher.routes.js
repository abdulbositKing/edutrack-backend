const express = require("express");

const {
  createTeacher,
  getTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/teacher.controller");

const validate = require("../middlewares/validate");

const {
  createTeacherSchema,
  updateTeacherSchema,
} = require("../validations/teacher.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teacher management
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     summary: Create a new teacher
 *     tags: [Teachers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - phone
 *               - email
 *               - specialization
 *               - experience
 *               - salary
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Ali
 *               lastName:
 *                 type: string
 *                 example: Karimov
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ali@gmail.com
 *               specialization:
 *                 type: string
 *                 example: Frontend Developer
 *               experience:
 *                 type: integer
 *                 example: 3
 *               salary:
 *                 type: number
 *                 example: 5000000
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: active
 *     responses:
 *       201:
 *         description: Teacher created successfully
 *       400:
 *         description: Validation error
 */
router.post("/", validate(createTeacherSchema), createTeacher);

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     summary: Get all teachers
 *     tags: [Teachers]
 *     responses:
 *       200:
 *         description: List of all teachers
 *       500:
 *         description: Server error
 */
router.get("/", getTeachers);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     summary: Get teacher by ID
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Teacher found
 *       404:
 *         description: Teacher not found
 */
router.get("/:id", getTeacherById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     summary: Update teacher
 *     tags: [Teachers]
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
 *               firstName:
 *                 type: string
 *                 example: Ali
 *               lastName:
 *                 type: string
 *                 example: Karimov
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ali@gmail.com
 *               specialization:
 *                 type: string
 *                 example: Backend Developer
 *               experience:
 *                 type: integer
 *                 example: 5
 *               salary:
 *                 type: number
 *                 example: 7000000
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: active
 *     responses:
 *       200:
 *         description: Teacher updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Teacher not found
 */
router.put("/:id", validate(updateTeacherSchema), updateTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     summary: Delete teacher
 *     tags: [Teachers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
 *       404:
 *         description: Teacher not found
 */
router.delete("/:id", deleteTeacher);

module.exports = router;
