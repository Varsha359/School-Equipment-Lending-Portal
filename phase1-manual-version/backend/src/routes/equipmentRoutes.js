import express from 'express';
import {
    createEquipment,
    deleteEquipment,
    getAllEquipments,
    updateEquipment
} from "../controllers/equipmentController.js";

const router = express.Router();

router.get("/",getAllEquipments);
router.post("/",createEquipment);
router.put("/:id",updateEquipment);
router.delete("/:id",deleteEquipment);

export default router;