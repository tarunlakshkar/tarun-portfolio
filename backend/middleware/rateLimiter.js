import rateLimit from 'express-rate-limit';

/**
 * Rate limiter for contact submissions to prevent spam.
 * Max 10 messages per 15-minute window per IP.
 */
export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact requests from this connection. Please try again after 15 minutes.',
  },
});

/**
 * Strict rate limiter for admin login to mitigate brute-force attacks.
 * Max 5 login attempts per 15-minute window per IP.
 */
export const adminLoginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many failed login attempts. Please try again after 15 minutes.',
  },
});
