# Web3 Message Signer & Verifier - Backend

A robust Node.js + Express backend service for verifying Ethereum message signatures using ethers.js.

## 🚀 Features

- **Signature Verification**: Verify Ethereum message signatures using ethers.js
- **RESTful API**: Clean, documented API endpoints
- **Security**: Helmet.js, CORS, rate limiting, input validation
- **Error Handling**: Comprehensive error handling and logging
- **Testing**: Full test suite with Jest and Supertest
- **Production Ready**: Environment configuration, graceful shutdown

## 🏗️ Architecture

```
src/
├── app.js              # Express application setup
├── server.js           # Server entry point
├── config/             # Configuration management
├── controllers/        # Request handlers
├── middleware/         # Custom middleware
├── routes/             # API route definitions
├── services/           # Business logic
└── utils/              # Utility functions

tests/
├── setup.js            # Test configuration
├── services/           # Service unit tests
└── integration/        # API integration tests
```

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd web3-message-signer-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 🔧 Scripts

```bash
# Development
npm run dev          # Start with nodemon

# Production
npm start            # Start production server

# Testing
npm test             # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage

# Linting
npm run lint         # Run ESLint
npm run lint:fix     # Fix linting issues
```

## 🌐 API Endpoints

### POST `/api/signature/verify`
Verify an Ethereum message signature.

**Request Body:**
```json
{
  "message": "Hello, Web3 World!",
  "signature": "0x1234...",
  "expectedSigner": "0x742d35Cc6634C0532925a3b8D4C9DB96C4b4d8b6"
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "isValid": true,
    "signer": "0x742d35Cc6634C0532925a3b8D4C9DB96C4b4d8b6",
    "originalMessage": "Hello, Web3 World!",
    "verifiedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Response (Error):**
```json
{
  "success": false,
  "error": "Invalid signature",
  "details": {
    "isValid": false,
    "signer": null,
    "originalMessage": "Hello, Web3 World!",
    "error": "Signature does not match the expected signer"
  }
}
```

### GET `/api/signature/stats`
Get service statistics.

**Response:**
```json
{
  "success": true,
  "data": {
    "service": "Web3 Message Signer & Verifier",
    "version": "1.0.0",
    "status": "operational",
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

### GET `/health`
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Configurable cross-origin requests
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive request validation
- **Error Sanitization**: No internal errors exposed in production

## 🧪 Testing

The project includes comprehensive testing:

- **Unit Tests**: Service layer testing
- **Integration Tests**: API endpoint testing
- **Test Coverage**: Jest coverage reporting

Run tests:
```bash
npm test
npm run test:coverage
```

## 📊 Validation Rules

### Message Validation
- Required field
- Must be a string
- Length: 1-10,000 characters

### Signature Validation
- Required field
- Must be valid Ethereum signature format
- Pattern: `0x` + 130 hex characters

### Expected Signer Validation
- Required field
- Must be a valid Ethereum address
- Pattern: `0x` + 40 hex characters
- Used to verify that the signature was created by the expected wallet

## 🚀 Deployment

### Environment Variables
```bash
PORT=5000                    # Server port
NODE_ENV=production          # Environment
FRONTEND_URL=https://...     # Frontend URL for CORS
RATE_LIMIT_MAX=100          # Rate limiting
LOG_LEVEL=info              # Logging level
```

### Production Considerations
- Set `NODE_ENV=production`
- Configure proper CORS origins
- Set up monitoring and logging
- Use process manager (PM2, Docker, etc.)

## 🔧 Configuration

The application uses a centralized configuration system in `src/config/index.js`:

- Server settings
- Security configurations
- Rate limiting
- Validation rules
- Logging preferences

## 📝 Error Handling

The application implements comprehensive error handling:

- **Validation Errors**: 400 Bad Request
- **Signature Errors**: 400 Bad Request
- **Server Errors**: 500 Internal Server Error
- **Not Found**: 404 with available endpoints

## 🧹 Code Quality

- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **JSDoc**: API documentation
- **Error Handling**: Comprehensive error management
- **Logging**: Structured logging with emojis

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the API documentation
- Review the test examples

## 🔮 Future Enhancements

- Database integration for signature history
- WebSocket support for real-time updates
- Multi-chain signature verification
- Advanced analytics and metrics
- Rate limiting per user/wallet
- Signature caching and optimization 