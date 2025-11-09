import { validationResult } from "express-validator";
import { ApiResponse } from "../utils/responseHandler.js";
import { HTTP_STATUS } from "../constants/index.js";

/**
 * Validation Result Handler Middleware
 */
export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map((error) => ({
            field: error.path || error.param,
            message: error.msg,
            value: error.value,
        }));

        return ApiResponse.badRequest(res, "Validation failed", formattedErrors);
    }
    next();
};

