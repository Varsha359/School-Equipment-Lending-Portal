import express from "express";
import {
    createBorrowRequest,
    updateRequestStatus,
    markAsReturned,
    getRequests,
} from "../controllers/borrowController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Borrow
 *   description: Manage borrow requests for equipment
 */

/**
 * @swagger
 * /borrow:
 *   post:
 *     summary: Create a new borrow request (students only)
 *     tags: [Borrow]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - equipmentId
 *               - quantity
 *               - startDate
 *               - endDate
 *             properties:
 *               equipmentId:
 *                 type: string
 *                 example: 652b6f9c9b1c1d3a4f123456
 *               quantity:
 *                 type: number
 *                 example: 2
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-10"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-11-12"
 *     responses:
 *       201:
 *         description: Borrow request created successfully
 *       400:
 *         description: Validation error or insufficient quantity
 *       401:
 *         description: Unauthorized
 */
router.post("/", authMiddleware, authorizeRoles("student"), createBorrowRequest);

/**
 * @swagger
 * /borrow/{id}/status:
 *   patch:
 *     summary: Update borrow request status (admin/staff only)
 *     tags: [Borrow]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Borrow request ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [Approved, Rejected]
 *                 example: Approved
 *     responses:
 *       200:
 *         description: Request status updated
 *       400:
 *         description: Invalid status
 *       404:
 *         description: Request not found
 */
router.patch("/:id/status", authMiddleware, authorizeRoles("admin", "staff"), updateRequestStatus);

/**
 * @swagger
 * /borrow/{id}/return:
 *   patch:
 *     summary: Mark borrow request as returned (admin/staff only)
 *     tags: [Borrow]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Borrow request ID
 *     responses:
 *       200:
 *         description: Item marked as returned
 *       400:
 *         description: Request not approved or invalid
 *       404:
 *         description: Request not found
 */
router.patch("/:id/return", authMiddleware, authorizeRoles("admin", "staff"), markAsReturned);

/**
 * @swagger
 * /borrow:
 *   get:
 *     summary: Get borrow requests (students see only their own; admin/staff see all)
 *     tags: [Borrow]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Pending, Approved, Rejected, Returned]
 *         description: Filter by request status
 *     responses:
 *       200:
 *         description: List of borrow requests
 *       401:
 *         description: Unauthorized
 */
router.get("/", authMiddleware, authorizeRoles("admin", "staff", "student"), getRequests);

export default router;
