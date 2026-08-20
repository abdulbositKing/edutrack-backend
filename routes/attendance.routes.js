const express = require("express");

const {
  createAttendance,
  getAttendances,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
} = require("../controllers/attendance.controller");

const validate = require("../middlewares/validate");

const {
  createAttendanceSchema,
  updateAttendanceSchema,
} = require("../validations/attendance.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Attendances
 *   description: Student attendance management
 */

/**
 * @swagger
 * /api/attendances:
 *   post:
 *     summary: Create attendance
 *     tags: [Attendances]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - lessonId
 *               - studentId
 *               - status
 *             properties:
 *               lessonId:
 *                 type: integer
 *                 example: 1
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               status:
 *                 type: string
 *                 enum: [present, absent, late, excused]
 *                 example: present
 *               note:
 *                 type: string
 *                 example: Student arrived on time
 *     responses:
 *       201:
 *         description: Attendance created successfully
 *       400:
 *         description: Bad request
 */
router.post("/", validate(createAttendanceSchema), createAttendance);

/**
 * @swagger
 * /api/attendances:
 *   get:
 *     summary: Get all attendances
 *     tags: [Attendances]
 *     responses:
 *       200:
 *         description: All attendances
 *       500:
 *         description: Server error
 */
router.get("/", getAttendances);

/**
 * @swagger
 * /api/attendances/{id}:
 *   get:
 *     summary: Get attendance by ID
 *     tags: [Attendances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Attendance found
 *       404:
 *         description: Attendance not found
 */
router.get("/:id", getAttendanceById);

/**
 * @swagger
 * /api/attendances/{id}:
 *   put:
 *     summary: Update attendance
 *     tags: [Attendances]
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
 *               lessonId:
 *                 type: integer
 *                 example: 1
 *               studentId:
 *                 type: integer
 *                 example: 1
 *               status:
 *                 type: string
 *                 enum: [present, absent, late, excused]
 *                 example: late
 *               note:
 *                 type: string
 *                 example: Student arrived 10 minutes late
 *     responses:
 *       200:
 *         description: Attendance updated successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Attendance not found
 */
router.put("/:id", validate(updateAttendanceSchema), updateAttendance);

/**
 * @swagger
 * /api/attendances/{id}:
 *   delete:
 *     summary: Delete attendance
 *     tags: [Attendances]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Attendance deleted successfully
 *       404:
 *         description: Attendance not found
 */
router.delete("/:id", deleteAttendance);

module.exports = router;
