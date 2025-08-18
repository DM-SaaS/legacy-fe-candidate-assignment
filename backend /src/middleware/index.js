const requestLogger = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
};

const validateSignatureRequest = (req, res, next) => {
    const { message, signature } = req.body;

    if (!message || typeof message !== 'string') {
        return res.status(400).json({
            error: 'Invalid request: message is required and must be a string'
        });
    }

    if (!signature || typeof signature !== 'string') {
        return res.status(400).json({
            error: 'Invalid request: signature is required and must be a string'
        });
    }

    if (message.length > 1000) {
        return res.status(400).json({
            error: 'Message too long: maximum 1000 characters allowed'
        });
    }

    // Basic signature format validation (should start with 0x and be 132 chars)
    if (!signature.startsWith('0x') || signature.length !== 132) {
        return res.status(400).json({
            error: 'Invalid signature format'
        });
    }

    next();
};

const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        availableEndpoints: [
            'POST /verify-signature',
        ]
    });
};

const globalErrorHandler = (error, req, res, next) => {
    console.error('Global error handler:', error);
    res.status(500).json({
        error: 'Internal server error',
        timestamp: new Date().toISOString()
    });
};

module.exports = {
    requestLogger,
    validateSignatureRequest,
    notFoundHandler,
    globalErrorHandler
};
