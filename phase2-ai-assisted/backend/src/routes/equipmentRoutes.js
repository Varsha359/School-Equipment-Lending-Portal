import express from 'express';
import {
    createEquipment,
    deleteEquipment,
    getAllEquipments,
    getEquipmentById,
    updateEquipment
} from "../controllers/equipmentController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validation.js";
import {
    createEquipmentValidator,
    updateEquipmentValidator,
    getEquipmentByIdValidator,
    deleteEquipmentValidator
} from "../validators/equipmentValidator.js";
import { USER_ROLES } from "../constants/index.js";

const router = express.Router();

// All authenticated users can view equipment
router.get(
    "/",
    authMiddleware,
    authorizeRoles(USER_ROLES.STUDENT, USER_ROLES.STAFF, USER_ROLES.ADMIN),
    getAllEquipments
);

router.get(
    "/:id",
    authMiddleware,
    authorizeRoles(USER_ROLES.STUDENT, USER_ROLES.STAFF, USER_ROLES.ADMIN),
    getEquipmentByIdValidator,
    validate,
    getEquipmentById
);

// Only admins can add/edit/delete equipment
router.post(
    "/",
    authMiddleware,
    authorizeRoles(USER_ROLES.ADMIN),
    createEquipmentValidator,
    validate,
    createEquipment
);

router.put(
    "/:id",
    authMiddleware,
    authorizeRoles(USER_ROLES.ADMIN),
    updateEquipmentValidator,
    validate,
    updateEquipment
);

router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles(USER_ROLES.ADMIN),
    deleteEquipmentValidator,
    validate,
    deleteEquipment
);

export default router;