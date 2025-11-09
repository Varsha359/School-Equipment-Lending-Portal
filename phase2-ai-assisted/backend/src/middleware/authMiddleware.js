import User from "../models/User.js";

// Verify token (simple)
export const authMiddleware = async (req, res, next) => {
    let token = req.header("Authorization");

    if (!token)
        return res.status(401).json({ message: "Access denied. No token provided." });
    // Remove "Bearer " if present
    if (token.startsWith("Bearer ")) {
        token = token.slice(7, token.length).trim();
    }

    const user = await User.findOne({ token });
    if (!user)
        return res.status(401).json({ message: "Invalid or expired token." });

    req.user = user;
    next();
};

// Restrict route by role
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res
                .status(403)
                .json({ message: "Access denied. Insufficient permissions." });
        }
        next();
    };
};
