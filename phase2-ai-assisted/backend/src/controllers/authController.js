import User from "../models/User.js";
import { v4 as uuidv4 } from "uuid";
import { ApiResponse } from "../utils/responseHandler.js";
import { ERROR_MESSAGES, SUCCESS_MESSAGES, HTTP_STATUS } from "../constants/index.js";

/**
 * User Signup Controller
 * @route POST /api/auth/signup
 */
export const signup = async (req, res, next) => {
    try {
        const { name, email, password, role = "student" } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return ApiResponse.conflict(res, ERROR_MESSAGES.USER_EXISTS);
        }

        // Create new user
        const newUser = new User({ name, email, password, role });
        await newUser.save();

        // Return success response without sensitive data
        return ApiResponse.created(res, {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
        }, SUCCESS_MESSAGES.USER_CREATED);
    } catch (err) {
        next(err);
    }
};

/**
 * User Login Controller
 * @route POST /api/auth/login
 */
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return ApiResponse.badRequest(res, ERROR_MESSAGES.INVALID_CREDENTIALS);
        }

        // Verify password
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return ApiResponse.badRequest(res, ERROR_MESSAGES.INVALID_CREDENTIALS);
        }

        // Generate token (simulated)
        user.token = uuidv4();
        await user.save();

        // Return success response with token and user info
        return ApiResponse.success(res, {
            token: user.token,
            role: user.role,
            userId: user._id,
            name: user.name,
            email: user.email,
        }, SUCCESS_MESSAGES.LOGIN_SUCCESS);
    } catch (err) {
        next(err);
    }
};

/**
 * User Logout Controller
 * @route POST /api/auth/logout
 */
export const logout = async (req, res, next) => {
    try {
        const { token } = req.body;

        if (!token) {
            return ApiResponse.badRequest(res, "Token is required");
        }

        // Find user by token and clear it
        const user = await User.findOne({ token });
        if (!user) {
            return ApiResponse.badRequest(res, "Invalid token");
        }

        user.token = null;
        await user.save();

        return ApiResponse.success(res, null, SUCCESS_MESSAGES.LOGOUT_SUCCESS);
    } catch (err) {
        next(err);
    }
};

