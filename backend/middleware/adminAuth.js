import { adminAuth } from '../config/firebaseAdmin.js';

const AUTHORIZED_ADMIN_UID = process.env.ADMIN_UID || 'bvVe1L1bYtdPmFWYhZ76PmQGkju2';
const DEFAULT_ALLOWED_ORIGINS = ['http://localhost:3000', 'http://localhost:5173'];

/**
 * Parse and normalize a URL/origin string to its exact HTTP(S) origin.
 */
const parseNormalizedOrigin = (value) => {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || parsed.origin === 'null') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
};

/**
 * Resolve normalized allowed origins from FRONTEND_URL or local development defaults.
 */
const getAllowedOrigins = () => {
  const configured = process.env.FRONTEND_URL
    ? process.env.FRONTEND_URL.split(',').map(parseNormalizedOrigin).filter(Boolean)
    : DEFAULT_ALLOWED_ORIGINS;

  return configured.length > 0 ? configured : DEFAULT_ALLOWED_ORIGINS;
};

/**
 * Middleware to protect admin routes using Firebase ID token verification
 * (Authorization: Bearer <token>) and strict admin UID authorization.
 */
export const adminProtect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Missing or invalid Authorization Bearer token.',
    });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Missing Firebase ID token.',
    });
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token, true);

    if (!decodedToken || decodedToken.uid !== AUTHORIZED_ADMIN_UID) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. Account is not authorized for admin access.',
      });
    }

    req.admin = {
      uid: decodedToken.uid,
      id: decodedToken.uid,
      name: decodedToken.name || process.env.ADMIN_NAME || 'Tarun Lakshkar',
      email: decodedToken.email || null,
      role: 'admin',
    };

    next();
  } catch (error) {
    const code = error?.code || '';
    const message =
      code === 'auth/id-token-expired'
        ? 'Your admin session has expired. Please sign in again.'
        : code === 'auth/id-token-revoked'
        ? 'Your admin session has been revoked. Please sign in again.'
        : 'Invalid or unauthorized Firebase ID token.';

    return res.status(401).json({
      success: false,
      message,
    });
  }
};

/**
 * Strict Origin / Referer validation middleware for state-changing admin requests.
 */
export const verifyAdminOrigin = (req, res, next) => {
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method)) {
    const rawOrigin =
      req.headers?.origin !== undefined ? req.headers.origin : req.headers?.referer;

    const hasBearerToken =
      typeof req.headers?.authorization === 'string' &&
      req.headers.authorization.startsWith('Bearer ');

    if (rawOrigin === undefined && hasBearerToken) {
      return next();
    }

    const parsedOrigin = parseNormalizedOrigin(rawOrigin);
    if (!parsedOrigin) {
      return res.status(403).json({
        success: false,
        message: 'Cross-origin request rejected: Origin missing or invalid.',
      });
    }

    const allowedOrigins = getAllowedOrigins();
    if (!allowedOrigins.includes(parsedOrigin)) {
      return res.status(403).json({
        success: false,
        message: 'Cross-origin request rejected: Origin not authorized.',
      });
    }
  }
  next();
};
