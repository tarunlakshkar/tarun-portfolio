import express from 'express';
import {
  getMe,
  getDashboardStats,
  getMessages,
  toggleMessageRead,
  deleteMessage,
} from '../controllers/adminController.js';
import { adminProtect, verifyAdminOrigin } from '../middleware/adminAuth.js';

const router = express.Router();

/**
 * Protected Admin Profile & Dashboard Routes
 * (Require valid Firebase ID token for the authorized admin UID)
 */
router.get('/me', adminProtect, getMe);
router.get('/stats', adminProtect, getDashboardStats);

/**
 * Protected Message Management Routes
 */
router.get('/messages', adminProtect, getMessages);
router.patch('/messages/:id/read', adminProtect, verifyAdminOrigin, toggleMessageRead);
router.delete('/messages/:id', adminProtect, verifyAdminOrigin, deleteMessage);

export default router;
