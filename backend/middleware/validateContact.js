/**
 * Input validation and sanitization middleware for contact submissions
 */
export const validateContactInput = (req, res, next) => {
  const { name, email, subject, message } = req.body || {};

  // Check required presence
  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Name is required.',
      field: 'name',
    });
  }

  if (!email || typeof email !== 'string' || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Email address is required.',
      field: 'email',
    });
  }

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Message content is required.',
      field: 'message',
    });
  }

  // Length boundaries
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = message.trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Name must be between 2 and 100 characters.',
      field: 'name',
    });
  }

  // Email format validation
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  if (!emailRegex.test(cleanEmail) || cleanEmail.length > 254) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address format (e.g. name@domain.com).',
      field: 'email',
    });
  }

  if (cleanSubject.length > 200) {
    return res.status(400).json({
      success: false,
      message: 'Subject cannot exceed 200 characters.',
      field: 'subject',
    });
  }

  if (cleanMessage.length < 5 || cleanMessage.length > 5000) {
    return res.status(400).json({
      success: false,
      message: 'Message must be between 5 and 5000 characters.',
      field: 'message',
    });
  }

  // Basic sanitization: strip script tags to mitigate stored XSS
  const sanitize = (str) => str.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

  req.sanitizedBody = {
    name: sanitize(cleanName),
    email: cleanEmail,
    subject: cleanSubject ? sanitize(cleanSubject) : 'Portfolio Website Inquiry',
    message: sanitize(cleanMessage),
  };

  next();
};
