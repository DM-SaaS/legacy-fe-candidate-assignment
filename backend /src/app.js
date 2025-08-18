const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const signatureRoutes = require('./routes/signatureRoutes');
const { requestLogger, globalErrorHandler, notFoundHandler } = require('./middleware');

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
    origin: "*"
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: 'Too many requests, please try again later' }
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));

// Request logging middleware
app.use(requestLogger);

// Routes
app.use('/', signatureRoutes);

// Error handling middleware
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;
