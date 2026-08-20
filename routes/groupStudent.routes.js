const express = require("express");

const {
  addStudentToGroup,
  getGroupStudents,
  getGroupStudentById,
  updateGroupStudent,
  removeStudentFromGroup,
} = require("../controllers/groupStudent.controller");

const validate = require("../middlewares/validate");

const {
  createGroupStudentSchema,
  updateGroupStudentSchema,
} = require("../validations/groupStudent.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Group Students
 *   description: Student and Group management
 */

/**
 * @swagger
 * /api/group-students:
 *   post:
 *     summary: Add student to group
 *     tags: [Group Students]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - groupId
 *             properties:
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               groupId:
 *                 type: integer
 *                 example: 1
 *               joinedAt:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-11"
 *     responses:
 *       201:
 *         description: Student added to group successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createGroupStudentSchema), addStudentToGroup);

/**
 * @swagger
 * /api/group-students:
 *   get:
 *     summary: Get all group students
 *     tags: [Group Students]
 *     responses:
 *       200:
 *         description: All group students
 *       500:
 *         description: Server error
 */
router.get("/", getGroupStudents);

/**
 * @swagger
 * /api/group-students/{id}:
 *   get:
 *     summary: Get group student by ID
 *     tags: [Group Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Group student found
 *       404:
 *         description: Group student not found
 */
router.get("/:id", getGroupStudentById);

/**
 * @swagger
 * /api/group-students/{id}:
 *   put:
 *     summary: Update group student
 *     tags: [Group Students]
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
 *               groupId:
 *                 type: integer
 *                 example: 2
 *               joinedAt:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-11"
 *     responses:
 *       200:
 *         description: Group student updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Group student not found
 */
router.put("/:id", validate(updateGroupStudentSchema), updateGroupStudent);

/**
 * @swagger
 * /api/group-students/{id}:
 *   delete:
 *     summary: Remove student from group
 *     tags: [Group Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Student removed from group successfully
 *       404:
 *         description: Group student not found
 */
router.delete("/:id", removeStudentFromGroup);

module.exports = router;
