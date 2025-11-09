/**
 * Frontend Validation Utilities
 */

/**
 * Email validation
 */
export const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Password validation
 */
export const validatePassword = (password) => {
    if (password.length < 6) {
        return { valid: false, message: "Password must be at least 6 characters long" };
    }
    if (!/(?=.*[a-z])/.test(password)) {
        return { valid: false, message: "Password must contain at least one lowercase letter" };
    }
    if (!/(?=.*[A-Z])/.test(password)) {
        return { valid: false, message: "Password must contain at least one uppercase letter" };
    }
    if (!/(?=.*\d)/.test(password)) {
        return { valid: false, message: "Password must contain at least one number" };
    }
    return { valid: true };
};

/**
 * Name validation
 */
export const validateName = (name) => {
    if (!name || name.trim().length < 2) {
        return { valid: false, message: "Name must be at least 2 characters long" };
    }
    if (name.length > 50) {
        return { valid: false, message: "Name must be less than 50 characters" };
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return { valid: false, message: "Name can only contain letters and spaces" };
    }
    return { valid: true };
};

/**
 * Date validation
 */
export const validateDateRange = (startDate, endDate) => {
    if (!startDate || !endDate) {
        return { valid: false, message: "Both start and end dates are required" };
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
        return { valid: false, message: "Start date cannot be in the past" };
    }

    if (end <= start) {
        return { valid: false, message: "End date must be after start date" };
    }

    return { valid: true };
};

/**
 * Quantity validation
 */
export const validateQuantity = (quantity, maxQuantity) => {
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 1) {
        return { valid: false, message: "Quantity must be at least 1" };
    }
    if (qty > maxQuantity) {
        return { valid: false, message: `Quantity cannot exceed ${maxQuantity}` };
    }
    return { valid: true };
};

/**
 * Equipment name validation
 */
export const validateEquipmentName = (name) => {
    if (!name || name.trim().length < 2) {
        return { valid: false, message: "Equipment name must be at least 2 characters long" };
    }
    if (name.length > 100) {
        return { valid: false, message: "Equipment name must be less than 100 characters" };
    }
    return { valid: true };
};

