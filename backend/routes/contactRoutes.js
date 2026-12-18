import express from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { validateContactInput } from '../middleware/validateContact.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

/**
 * Route: POST /api/contact
 * Handles contact form submissions with rate limiting and validation
 */
router.post('/', contactRateLimiter, validateContactInput, submitContactMessage);

export default router;
