import express from 'express';
import {
    createEquipment,
    deleteEquipment,
    getAllEquipments, getEquipmentById,
    updateEquipment
} from "../controllers/equipmentController.js";

const router = express.Router();

router.get("/",getAllEquipments);
router.get("/:id",getEquipmentById);
router.post("/",createEquipment);
router.put("/:id",updateEquipment);
router.delete("/:id",deleteEquipment);

export default router;