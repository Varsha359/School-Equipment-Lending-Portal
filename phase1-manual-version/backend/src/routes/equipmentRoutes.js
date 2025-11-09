// routes/equipmentRoutes.js
import express from "express";
import {
    createEquipment,
    deleteEquipment,
    getAllEquipments,
    getEquipmentById,
    updateEquipment,
} from "../controllers/equipmentController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Equipment
 *   description: Manage school equipment inventory
 */

/**
 * @swagger
 * /equipment:
 *   get:
 *     summary: Get all equipment items
 *     tags: [Equipment]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all equipment
 *       401:
 *         description: Unauthorized
 */
router.get(
    "/",
    authMiddleware,
    authorizeRoles("student", "staff", "admin"),
    getAllEquipments
);

/**
 * @swagger
 * /equipment/{id}:
 *   get:
 *     summary: Get equipment details by ID
 *     tags: [Equipment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Equipment ID
 *     responses:
 *       200:
 *         description: Equipment details retrieved successfully
 *       404:
 *         description: Equipment not found
 */
router.get(
    "/:id",
    authMiddleware,
    authorizeRoles("student", "staff", "admin"),
    getEquipmentById
);

/**
 * @swagger
 * /equipment:
 *   post:
 *     summary: Create a new equipment item (admin only)
 *     tags: [Equipment]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - quantity
 *             properties:
 *               name:
 *                 type: string
 *                 example: Microscope
 *               category:
 *                 type: string
 *                 example: Lab
 *               quantity:
 *                 type: number
 *                 example: 10
 *               description:
 *                 type: string
 *                 example: High precision microscope
 *     responses:
 *       201:
 *         description: Equipment created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", authMiddleware, authorizeRoles("admin"), createEquipment);

/**
 * @swagger
 * /equipment/{id}:
 *    patch:
 *     summary: Update equipment details (admin only)
 *     tags: [Equipment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Equipment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Equipment updated successfully
 *       404:
 *         description: Equipment not found
 *       401:
 *         description: Unauthorized
 */
router.patch("/:id", authMiddleware, authorizeRoles("admin"), updateEquipment);

/**
 * @swagger
 * /equipment/{id}:
 *   delete:
 *     summary: Delete equipment by ID (admin only)
 *     tags: [Equipment]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Equipment ID
 *     responses:
 *       200:
 *         description: Equipment deleted successfully
 *       404:
 *         description: Equipment not found
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteEquipment);

export default router;
