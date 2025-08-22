const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for demonstration
const signatures = new Map();

// Utility function to verify signature
function verifySignature(message, signature) {
  try {
    // Recover the signer's address from the signature
    const signer = ethers.verifyMessage(message, signature);
    return {
      isValid: true,
      signer: signer,
      originalMessage: message
    };
  } catch (error) {
    console.error('Signature verification failed:', error.message);
    return {
      isValid: false,
      signer: null,
      originalMessage: message,
      error: error.message
    };
  }
}

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.post('/verify-signature', (req, res) => {
  const { message, signature } = req.body;

  // Validate input
  if (!message || !signature) {
    return res.status(400).json({
      error: 'Missing required fields: message and signature'
    });
  }

  // Verify the signature
  const result = verifySignature(message, signature);

  // Store result if valid (for demonstration purposes)
  if (result.isValid) {
    const id = Date.now().toString();
    signatures.set(id, {
      id,
      message,
      signature,
      signer: result.signer,
      timestamp: new Date().toISOString()
    });
  }

  res.json(result);
});

// Get all stored signatures (bonus endpoint for debugging)
app.get('/signatures', (req, res) => {
  const allSignatures = Array.from(signatures.values());
  res.json(allSignatures);
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Verify endpoint: http://localhost:${PORT}/verify-signature`);
});

module.exports = app;