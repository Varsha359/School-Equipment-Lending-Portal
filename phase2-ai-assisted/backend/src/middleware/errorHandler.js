import { ApiResponse } from "../utils/responseHandler.js";
import { HTTP_STATUS } from "../constants/index.js";

/**
 * Global Error Handler Middleware
 */
export const errorHandler = (err, req, res, next) => {
    console.error("Error:", err);

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map((e) => ({
            field: e.path,
            message: e.message,
        }));
        return ApiResponse.badRequest(res, "Validation failed", errors);
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        return ApiResponse.conflict(res, `${field} already exists`);
    }

    // Mongoose cast error (invalid ObjectId)
    if (err.name === "CastError") {
        return ApiResponse.badRequest(res, "Invalid ID format");
    }

    // JWT errors
    if (err.name === "JsonWebTokenError") {
        return ApiResponse.unauthorized(res, "Invalid token");
    }

    if (err.name === "TokenExpiredError") {
        return ApiResponse.unauthorized(res, "Token expired");
    }

    // Default error
    return ApiResponse.internalError(
        res,
        process.env.NODE_ENV === "production" ? "Internal server error" : err.message
    );
};

/**
 * 404 Not Found Handler
 */
export const notFoundHandler = (req, res) => {
    ApiResponse.notFound(res, `Route ${req.originalUrl} not found`);
};

