import express from 'express';
import { adminAuth } from '../config/firebaseAdmin.js';

const router = express.Router();

const AUTHORIZED_ADMIN_UID = 'bvVe1L1bYtdPmFWYhZ76PmQGkju2';

/**
 * Temporary isolated endpoint to verify Firebase ID tokens and admin UID authorization.
 * GET /api/firebase-test/verify
 */
router.get('/verify', async (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Missing or invalid Authorization Bearer token.',
    });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Missing or invalid Authorization Bearer token.',
    });
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token, true);

    if (decodedToken.uid !== AUTHORIZED_ADMIN_UID) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: UID is not permitted for admin access.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Firebase ID token verified and admin UID authorized.',
      uid: decodedToken.uid,
      email: decodedToken.email || null,
    });
  } catch (error) {
    const code = error?.code || '';
    const message =
      code === 'auth/id-token-expired'
        ? 'Firebase ID token has expired.'
        : code === 'auth/id-token-revoked'
        ? 'Firebase ID token has been revoked.'
        : 'Invalid or unauthorized Firebase ID token.';

    return res.status(401).json({
      success: false,
      message,
    });
  }
});

export default router;
