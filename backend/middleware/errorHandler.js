/**
 * Global API error handling middleware
 */
export const errorHandler = (err, req, res, next) => {
  console.error('Unhandled Application Error:', err);

  // Payload too large error (express.json limit)
  if (err.type === 'entity.too.large') {
    return res.status(413).json({
      success: false,
      message: 'Request payload too large. Please shorten your message.',
    });
  }

  // Safe fallback for unexpected server errors
  const isProduction = process.env.NODE_ENV === 'production';
  return res.status(err.statusCode || 500).json({
    success: false,
    message: isProduction
      ? 'An unexpected error occurred while processing your request. Please try again later.'
      : err.message || 'Internal server error.',
  });
};
