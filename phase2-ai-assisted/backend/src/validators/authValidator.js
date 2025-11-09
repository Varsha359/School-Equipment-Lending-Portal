import { body } from "express-validator";
import { USER_ROLES } from "../constants/index.js";

/**
 * Signup Validation Rules
 */
export const signupValidator = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2, max: 50 })
        .withMessage("Name must be between 2 and 50 characters")
        .matches(/^[a-zA-Z\s]+$/)
        .withMessage("Name can only contain letters and spaces"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email address")
        .normalizeEmail()
        .toLowerCase(),

    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long")
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage("Password must contain at least one uppercase letter, one lowercase letter, and one number"),

    body("role")
        .optional()
        .isIn(Object.values(USER_ROLES))
        .withMessage(`Role must be one of: ${Object.values(USER_ROLES).join(", ")}`),
];

/**
 * Login Validation Rules
 */
export const loginValidator = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email address")
        .normalizeEmail()
        .toLowerCase(),

    body("password")
        .notEmpty()
        .withMessage("Password is required"),
];

/**
 * Logout Validation Rules
 */
export const logoutValidator = [
    body("token")
        .notEmpty()
        .withMessage("Token is required"),
];

