import { adminDatabase } from '../config/firebaseAdmin.js';

const MESSAGES_REF = 'messages';
const INVALID_RTDB_KEY_CHARS = /[.#$\[\]\/]/;

/**
 * Fetch all messages from Firebase RTDB sorted newest-first.
 */
const fetchSortedMessages = async () => {
  const snapshot = await adminDatabase.ref(MESSAGES_REF).once('value');
  const raw = snapshot.val();
  if (!raw || typeof raw !== 'object') {
    return [];
  }

  return Object.entries(raw)
    .map(([id, item]) => ({
      _id: id,
      id,
      name: item?.name || '',
      email: item?.email || '',
      subject: item?.subject || 'Portfolio Website Inquiry',
      message: item?.message || '',
      isRead: Boolean(item?.isRead),
      createdAt: item?.createdAt || null,
      createdAtMs:
        typeof item?.createdAtMs === 'number'
          ? item.createdAtMs
          : item?.createdAt
          ? Date.parse(item.createdAt) || 0
          : 0,
    }))
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
};

/**
 * Validate Firebase RTDB message key format.
 */
const isValidMessageKey = (id) => {
  return typeof id === 'string' && id.trim().length > 0 && !INVALID_RTDB_KEY_CHARS.test(id);
};

/**
 * @desc    Get currently authenticated admin profile
 * @route   GET /api/admin/me
 * @access  Protected (Admin)
 */
export const getMe = (req, res) => {
  return res.status(200).json({
    success: true,
    admin: req.admin,
  });
};

/**
 * @desc    Get dashboard metrics (total, unread, read counts, and recent messages)
 * @route   GET /api/admin/stats
 * @access  Protected (Admin)
 */
export const getDashboardStats = async (req, res, next) => {
  try {
    const allMessages = await fetchSortedMessages();
    const total = allMessages.length;
    const unread = allMessages.filter((m) => !m.isRead).length;
    const read = total - unread;
    const recentMessages = allMessages.slice(0, 5);

    return res.status(200).json({
      success: true,
      stats: {
        total,
        unread,
        read,
      },
      recentMessages,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get contact messages with filtering, searching, and pagination
 * @route   GET /api/admin/messages
 * @access  Protected (Admin)
 */
export const getMessages = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 50 } = req.query;

    let filtered = await fetchSortedMessages();

    if (status === 'unread') {
      filtered = filtered.filter((m) => !m.isRead);
    } else if (status === 'read') {
      filtered = filtered.filter((m) => m.isRead);
    }

    if (search && typeof search === 'string' && search.trim()) {
      const needle = search.trim().toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(needle) ||
          m.email.toLowerCase().includes(needle) ||
          m.subject.toLowerCase().includes(needle)
      );
    }

    const totalMatching = filtered.length;
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 50));
    const skip = (pageNum - 1) * limitNum;
    const messages = filtered.slice(skip, skip + limitNum);

    return res.status(200).json({
      success: true,
      count: messages.length,
      total: totalMatching,
      page: pageNum,
      pages: Math.ceil(totalMatching / limitNum) || 1,
      messages,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Toggle or set message read/unread status
 * @route   PATCH /api/admin/messages/:id/read
 * @access  Protected (Admin)
 */
export const toggleMessageRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidMessageKey(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message ID format.',
      });
    }

    const msgRef = adminDatabase.ref(`${MESSAGES_REF}/${id}`);
    const snapshot = await msgRef.once('value');

    if (!snapshot.exists()) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.',
      });
    }

    const existing = snapshot.val();
    const nextIsRead =
      typeof req.body?.isRead === 'boolean' ? req.body.isRead : !Boolean(existing?.isRead);

    await msgRef.update({ isRead: nextIsRead });

    return res.status(200).json({
      success: true,
      message: `Message marked as ${nextIsRead ? 'read' : 'unread'}.`,
      data: {
        _id: id,
        id,
        ...existing,
        isRead: nextIsRead,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a contact message permanently
 * @route   DELETE /api/admin/messages/:id
 * @access  Protected (Admin)
 */
export const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidMessageKey(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid message ID format.',
      });
    }

    const msgRef = adminDatabase.ref(`${MESSAGES_REF}/${id}`);
    const snapshot = await msgRef.once('value');

    if (!snapshot.exists()) {
      return res.status(404).json({
        success: false,
        message: 'Message not found or already deleted.',
      });
    }

    const deleted = snapshot.val();
    await msgRef.remove();

    console.log(`🗑️ Admin deleted message [ID: ${id}] from: ${deleted?.name || 'Unknown'} <${deleted?.email || ''}>`);

    return res.status(200).json({
      success: true,
      message: 'Message deleted successfully.',
      data: { id },
    });
  } catch (error) {
    next(error);
  }
};
