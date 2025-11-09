import express from 'express';
import {
  getAllEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment,
  searchEquipment
} from '../controllers/equipmentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllEquipment);
router.get('/search', searchEquipment);
router.get('/:id', getEquipmentById);

// Admin only routes
router.post('/', authenticate, authorize('admin'), createEquipment);
router.put('/:id', authenticate, authorize('admin'), updateEquipment);
router.delete('/:id', authenticate, authorize('admin'), deleteEquipment);

export default router;

