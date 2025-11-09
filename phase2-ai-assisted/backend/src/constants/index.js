// Application Constants
export const USER_ROLES = {
    STUDENT: "student",
    STAFF: "staff",
    ADMIN: "admin",
};

export const BORROW_REQUEST_STATUS = {
    PENDING: "Pending",
    APPROVED: "Approved",
    REJECTED: "Rejected",
    RETURNED: "Returned",
};

export const EQUIPMENT_CATEGORIES = {
    SPORTS: "Sports",
    LAB: "Lab",
    MUSIC: "Music",
    ELECTRONICS: "Electronics",
    PROJECT: "Project",
    OTHER: "Other",
};

export const EQUIPMENT_CONDITIONS = {
    NEW: "New",
    GOOD: "Good",
    FAIR: "Fair",
    POOR: "Poor",
};

export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
    VALIDATION_ERROR: "Validation failed",
    UNAUTHORIZED: "Unauthorized access",
    FORBIDDEN: "Access denied",
    NOT_FOUND: "Resource not found",
    INTERNAL_ERROR: "Internal server error",
    USER_EXISTS: "User already exists",
    INVALID_CREDENTIALS: "Invalid email or password",
    EQUIPMENT_NOT_FOUND: "Equipment not found",
    INSUFFICIENT_QUANTITY: "Insufficient quantity available",
    INVALID_DATE_RANGE: "Invalid date range",
    INVALID_STATUS: "Invalid status",
};

export const SUCCESS_MESSAGES = {
    USER_CREATED: "User registered successfully",
    LOGIN_SUCCESS: "Login successful",
    LOGOUT_SUCCESS: "Logout successful",
    EQUIPMENT_CREATED: "Equipment created successfully",
    EQUIPMENT_UPDATED: "Equipment updated successfully",
    EQUIPMENT_DELETED: "Equipment deleted successfully",
    REQUEST_CREATED: "Borrow request submitted successfully",
    REQUEST_UPDATED: "Request updated successfully",
    ITEM_RETURNED: "Item marked as returned",
};

