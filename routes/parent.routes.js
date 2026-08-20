const express = require("express");

const {
  createParent,
  getParents,
  getParentById,
  updateParent,
  deleteParent,
} = require("../controllers/parent.controller");

const validate = require("../middlewares/validate");

const {
  createParentSchema,
  updateParentSchema,
} = require("../validations/parent.validation");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parent management
 */

/**
 * @swagger
 * /api/parents:
 *   post:
 *     summary: Create a new parent
 *     tags: [Parents]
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
 *               - relation
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Akmal
 *               lastName:
 *                 type: string
 *                 example: Karimov
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: akmal@gmail.com
 *               relation:
 *                 type: string
 *                 enum: [father, mother, guardian]
 *                 example: father
 *               address:
 *                 type: string
 *                 example: Namangan
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: active
 *     responses:
 *       201:
 *         description: Parent created successfully
 *       400:
 *         description: Validation error
 */
router.post("/", validate(createParentSchema), createParent);

/**
 * @swagger
 * /api/parents:
 *   get:
 *     summary: Get all parents
 *     tags: [Parents]
 *     responses:
 *       200:
 *         description: List of all parents
 *       500:
 *         description: Server error
 */
router.get("/", getParents);

/**
 * @swagger
 * /api/parents/{id}:
 *   get:
 *     summary: Get parent by ID
 *     tags: [Parents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Parent found
 *       404:
 *         description: Parent not found
 */
router.get("/:id", getParentById);

/**
 * @swagger
 * /api/parents/{id}:
 *   put:
 *     summary: Update parent
 *     tags: [Parents]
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
 *                 example: Akmal
 *               lastName:
 *                 type: string
 *                 example: Karimov
 *               phone:
 *                 type: string
 *                 example: "+998991234567"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: akmal@gmail.com
 *               relation:
 *                 type: string
 *                 enum: [father, mother, guardian]
 *                 example: father
 *               address:
 *                 type: string
 *                 example: Namangan
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: active
 *     responses:
 *       200:
 *         description: Parent updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Parent not found
 */
router.put("/:id", validate(updateParentSchema), updateParent);

/**
 * @swagger
 * /api/parents/{id}:
 *   delete:
 *     summary: Delete parent
 *     tags: [Parents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Parent deleted successfully
 *       404:
 *         description: Parent not found
 */
router.delete("/:id", deleteParent);

module.exports = router;
