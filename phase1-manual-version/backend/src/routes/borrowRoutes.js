import express from "express";
import {
    createBorrowRequest,
    updateRequestStatus,
    markAsReturned,
    getRequests
} from "../controllers/borrowController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware, authorizeRoles("student"), createBorrowRequest);
router.put("/update-status", authMiddleware, authorizeRoles("admin", "staff"), updateRequestStatus);
router.put("/mark-returned", authMiddleware, authorizeRoles("admin", "staff"), markAsReturned);
router.get("/requests", authMiddleware, authorizeRoles("admin", "staff"), getRequests);

export default router;
