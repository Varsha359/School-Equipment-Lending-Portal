import { body, param } from "express-validator";
import { EQUIPMENT_CATEGORIES, EQUIPMENT_CONDITIONS } from "../constants/index.js";

/**
 * Create Equipment Validation Rules
 */
export const createEquipmentValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Equipment name is required")
        .isLength({ min: 2, max: 100 })
        .withMessage("Equipment name must be between 2 and 100 characters"),

    body("category")
        .notEmpty()
        .withMessage("Category is required")
        .isIn(Object.values(EQUIPMENT_CATEGORIES))
        .withMessage(`Category must be one of: ${Object.values(EQUIPMENT_CATEGORIES).join(", ")}`),

    body("condition")
        .optional()
        .isIn(Object.values(EQUIPMENT_CONDITIONS))
        .withMessage(`Condition must be one of: ${Object.values(EQUIPMENT_CONDITIONS).join(", ")}`),

    body("quantity")
        .notEmpty()
        .withMessage("Quantity is required")
        .isInt({ min: 1 })
        .withMessage("Quantity must be a positive integer")
        .toInt(),

    body("availability")
        .optional()
        .isBoolean()
        .withMessage("Availability must be a boolean value")
        .toBoolean(),
];

/**
 * Update Equipment Validation Rules
 */
export const updateEquipmentValidator = [
    param("id")
        .notEmpty()
        .withMessage("Equipment ID is required")
        .isMongoId()
        .withMessage("Invalid equipment ID format"),

    body("name")
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage("Equipment name must be between 2 and 100 characters"),

    body("category")
        .optional()
        .isIn(Object.values(EQUIPMENT_CATEGORIES))
        .withMessage(`Category must be one of: ${Object.values(EQUIPMENT_CATEGORIES).join(", ")}`),

    body("condition")
        .optional()
        .isIn(Object.values(EQUIPMENT_CONDITIONS))
        .withMessage(`Condition must be one of: ${Object.values(EQUIPMENT_CONDITIONS).join(", ")}`),

    body("quantity")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Quantity must be a non-negative integer")
        .toInt(),

    body("availability")
        .optional()
        .isBoolean()
        .withMessage("Availability must be a boolean value")
        .toBoolean(),
];

/**
 * Get Equipment by ID Validation
 */
export const getEquipmentByIdValidator = [
    param("id")
        .notEmpty()
        .withMessage("Equipment ID is required")
        .isMongoId()
        .withMessage("Invalid equipment ID format"),
];

/**
 * Delete Equipment Validation
 */
export const deleteEquipmentValidator = [
    param("id")
        .notEmpty()
        .withMessage("Equipment ID is required")
        .isMongoId()
        .withMessage("Invalid equipment ID format"),
];

