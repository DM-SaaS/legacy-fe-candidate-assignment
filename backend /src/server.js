const app = require('./app');

const PORT = process.env.PORT || 3001;

// Graceful shutdown handling
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    process.exit(0);
});

app.listen(PORT, () => {
    console.log(`Web3 Message Verifier API running on port ${PORT}`);
    console.log(`Signature verification: POST http://localhost:${PORT}/verify-signature`);
});
