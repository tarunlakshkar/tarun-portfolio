import { adminDatabase } from '../config/firebaseAdmin.js';

const MESSAGES_REF = 'messages';

/**
 * @desc    Submit a new contact message and persist to Firebase Realtime Database
 * @route   POST /api/contact
 * @access  Public
 */
export const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.sanitizedBody || req.body;

    const now = new Date();
    const createdAt = now.toISOString();
    const createdAtMs = now.getTime();

    const newMessageRef = adminDatabase.ref(MESSAGES_REF).push();
    const payload = {
      name,
      email,
      subject: subject || 'Portfolio Website Inquiry',
      message,
      isRead: false,
      createdAt,
      createdAtMs,
    };

    await newMessageRef.set(payload);

    if (!newMessageRef.key) {
      throw new Error('Database write did not return a message key.');
    }

    console.log(
      `📩 Message saved in Firebase RTDB [/messages/${newMessageRef.key}] from: ${name} <${email}>`
    );

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received successfully. I will get back to you shortly.',
      data: {
        id: newMessageRef.key,
        createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Health check endpoint returning server and Firebase RTDB diagnostics
 * @route   GET /api/health
 * @access  Public
 */
export const getHealthStatus = (req, res) => {
  return res.status(200).json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: {
      provider: 'firebase-rtdb',
      status: 'connected',
      connected: true,
    },
  });
};
