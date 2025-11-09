import express from 'express';
import {
  createBorrowRequest,
  getBorrowRequests,
  getBorrowRequestById,
  approveBorrowRequest,
  rejectBorrowRequest,
  issueEquipment,
  returnEquipment,
  getUserBorrowRequests
} from '../controllers/borrowController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// User routes
router.post('/', authenticate, createBorrowRequest);
router.get('/my-requests', authenticate, getUserBorrowRequests);

// Staff/Admin routes - must come before /:id route
router.get('/', authenticate, authorize('staff', 'admin'), getBorrowRequests);

// User routes (continued)
router.get('/:id', authenticate, getBorrowRequestById);

// Staff/Admin routes (continued)
router.put('/:id/approve', authenticate, authorize('staff', 'admin'), approveBorrowRequest);
router.put('/:id/reject', authenticate, authorize('staff', 'admin'), rejectBorrowRequest);
router.put('/:id/issue', authenticate, authorize('staff', 'admin'), issueEquipment);
router.put('/:id/return', authenticate, authorize('staff', 'admin'), returnEquipment);

export default router;

