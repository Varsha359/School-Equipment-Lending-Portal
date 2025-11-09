import express from "express";
import {
    createBorrowRequest,
    updateRequestStatus,
    markAsReturned,
    getRequests
} from "../controllers/borrowController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validation.js";
import {
    createBorrowRequestValidator,
    updateRequestStatusValidator,
    markAsReturnedValidator,
    getRequestsValidator
} from "../validators/borrowValidator.js";
import { USER_ROLES } from "../constants/index.js";

const router = express.Router();

router.post(
    "/create",
    authMiddleware,
    authorizeRoles(USER_ROLES.STUDENT, USER_ROLES.STAFF),
    createBorrowRequestValidator,
    validate,
    createBorrowRequest
);

router.put(
    "/update-status",
    authMiddleware,
    authorizeRoles(USER_ROLES.ADMIN, USER_ROLES.STAFF),
    updateRequestStatusValidator,
    validate,
    updateRequestStatus
);

router.put(
    "/mark-returned",
    authMiddleware,
    authorizeRoles(USER_ROLES.ADMIN, USER_ROLES.STAFF),
    markAsReturnedValidator,
    validate,
    markAsReturned
);

router.get(
    "/requests",
    authMiddleware,
    getRequestsValidator,
    validate,
    getRequests
);

export default router;
