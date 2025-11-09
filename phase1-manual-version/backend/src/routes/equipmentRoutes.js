import express from 'express';
import {
    createEquipment,
    deleteEquipment,
    getAllEquipments, getEquipmentById,
    updateEquipment
} from "../controllers/equipmentController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";


const router = express.Router();

//Staff, students and admins can view equipment
router.get("/",authMiddleware, authorizeRoles("student","staff","admin"),getAllEquipments);
router.get("/:id",authMiddleware, authorizeRoles("student","staff","admin"),getEquipmentById);

//Only admins can add/edit/delete equipment
router.post("/",authMiddleware, authorizeRoles("admin"),createEquipment);
router.put("/:id",authMiddleware, authorizeRoles("admin"),updateEquipment);
router.delete("/:id",authMiddleware, authorizeRoles("admin"),deleteEquipment);

export default router;