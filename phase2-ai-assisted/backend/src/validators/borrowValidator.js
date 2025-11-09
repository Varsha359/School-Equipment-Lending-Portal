import { body, param, query } from "express-validator";
import { BORROW_REQUEST_STATUS } from "../constants/index.js";

/**
 * Create Borrow Request Validation Rules
 */
export const createBorrowRequestValidator = [
    body("equipmentId")
        .notEmpty()
        .withMessage("Equipment ID is required")
        .isMongoId()
        .withMessage("Invalid equipment ID format"),

    body("quantity")
        .notEmpty()
        .withMessage("Quantity is required")
        .isInt({ min: 1 })
        .withMessage("Quantity must be a positive integer")
        .toInt(),

    body("startDate")
        .notEmpty()
        .withMessage("Start date is required")
        .isISO8601()
        .withMessage("Start date must be a valid date")
        .custom((value) => {
            const startDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (startDate < today) {
                throw new Error("Start date cannot be in the past");
            }
            return true;
        }),

    body("endDate")
        .notEmpty()
        .withMessage("End date is required")
        .isISO8601()
        .withMessage("End date must be a valid date")
        .custom((value, { req }) => {
            const endDate = new Date(value);
            const startDate = new Date(req.body.startDate);
            if (endDate <= startDate) {
                throw new Error("End date must be after start date");
            }
            return true;
        }),
];

/**
 * Update Request Status Validation Rules
 */
export const updateRequestStatusValidator = [
    body("requestId")
        .notEmpty()
        .withMessage("Request ID is required")
        .isMongoId()
        .withMessage("Invalid request ID format"),

    body("status")
        .notEmpty()
        .withMessage("Status is required")
        .isIn([BORROW_REQUEST_STATUS.APPROVED, BORROW_REQUEST_STATUS.REJECTED])
        .withMessage(`Status must be either ${BORROW_REQUEST_STATUS.APPROVED} or ${BORROW_REQUEST_STATUS.REJECTED}`),
];

/**
 * Mark as Returned Validation Rules
 */
export const markAsReturnedValidator = [
    body("requestId")
        .notEmpty()
        .withMessage("Request ID is required")
        .isMongoId()
        .withMessage("Invalid request ID format"),
];

/**
 * Get Requests Query Validation
 */
export const getRequestsValidator = [
    query("status")
        .optional()
        .isIn(Object.values(BORROW_REQUEST_STATUS))
        .withMessage(`Status must be one of: ${Object.values(BORROW_REQUEST_STATUS).join(", ")}`),
];

