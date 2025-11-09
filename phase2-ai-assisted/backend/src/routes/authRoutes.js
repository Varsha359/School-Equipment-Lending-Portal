import express from "express";
import { signup, login, logout } from "../controllers/authController.js";
import { signupValidator, loginValidator, logoutValidator } from "../validators/authValidator.js";
import { validate } from "../middleware/validation.js";

const router = express.Router();

router.post("/signup", signupValidator, validate, signup);
router.post("/login", loginValidator, validate, login);
router.post("/logout", logoutValidator, validate, logout);

export default router;