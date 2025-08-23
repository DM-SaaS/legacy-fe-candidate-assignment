const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: `The requested resource ${req.originalUrl} was not found on this server`,
    timestamp: new Date().toISOString(),
    availableEndpoints: [
      {
        method: 'GET',
        path: '/health',
        description: 'Health check endpoint'
      },
      {
        method: 'POST',
        path: '/api/signature/verify',
        description: 'Verify a signature'
      },
      {
        method: 'GET',
        path: '/api/signature/stats',
        description: 'Get service statistics'
      }
    ]
  });
};

module.exports = notFoundHandler; 