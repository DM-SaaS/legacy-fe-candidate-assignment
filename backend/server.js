import express from 'express';
import cors from 'cors';
import { ethers } from 'ethers';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for message history (in a real app, this would be a database)
const messageHistory = [];

/**
 * Verify a signature using ethers.js
 * @param {string} message - The original message
 * @param {string} signature - The signature to verify
 * @returns {Object} - Verification result
 */
function verifySignature(message, signature) {
  try {
    const messageHash = ethers.hashMessage(message);
    
    // Recover the address from the signature
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    
    // Additional verification: check if the signature is valid
    const isValid = ethers.verifyMessage(message, signature) === recoveredAddress;
    
    return {
      isValid,
      signer: recoveredAddress,
      originalMessage: message
    };
  } catch (error) {
    console.error('Signature verification error:', error);
    return {
      isValid: false,
      signer: null,
      originalMessage: message,
      error: error.message
    };
  }
}

// Routes

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

/**
 * Verify signature endpoint
 * POST /verify-signature
 */
app.post('/verify-signature', (req, res) => {
  try {
    const { message, signature } = req.body;

    // Validate input
    if (!message || !signature) {
      return res.status(400).json({
        error: 'Missing required fields: message and signature are required'
      });
    }

    if (typeof message !== 'string' || typeof signature !== 'string') {
      return res.status(400).json({
        error: 'Invalid input types: message and signature must be strings'
      });
    }

    // Verify the signature
    const result = verifySignature(message, signature);
    
    // Store in history for demonstration purposes
    const historyEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...result
    };
    
    messageHistory.push(historyEntry);
    
    // Keep only last 100 entries to prevent memory issues
    if (messageHistory.length > 100) {
      messageHistory.shift();
    }

    res.json(result);
  } catch (error) {
    console.error('Error in verify-signature endpoint:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

/**
 * Get message history endpoint
 * GET /history
 */
app.get('/history', (req, res) => {
  res.json({
    messages: messageHistory,
    count: messageHistory.length
  });
});

/**
 * Clear message history endpoint (for testing)
 * DELETE /history
 */
app.delete('/history', (req, res) => {
  messageHistory.length = 0;
  res.json({ message: 'History cleared' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
  console.log(`🔐 Signature verification: POST http://localhost:${PORT}/verify-signature`);
});

export default app;
