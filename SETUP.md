# Web3 Message Signer & Verifier - Setup Guide

This is a full-stack Web3 application that allows users to authenticate with Dynamic.xyz embedded wallets, sign custom messages, and verify those signatures on the backend.

## 🏗️ Project Structure

```
web3-message-signer/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   ├── components/      # React components (.jsx)
│   │   ├── App.jsx          # Main application component
│   │   └── main.jsx         # Application entry point
│   ├── public/
│   ├── vite.config.js       # Vite configuration
│   └── package.json
├── backend/                  # Node.js + Express API (ES modules)
│   ├── tests/               # Test files
│   ├── server.js            # Main server file
│   └── package.json
├── package.json             # Root workspace configuration
├── pnpm-workspace.yaml      # pnpm workspace configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Dynamic.xyz account and environment ID

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd legacy-fe-candidate-assignment

# Install backend dependencies
cd backend
pnpm install

# Install frontend dependencies
cd ../frontend
pnpm install
```

### 2. Environment Configuration

#### Backend Configuration

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp env.example .env
```

Edit `.env` with your configuration:

```env
PORT=3001
DYNAMIC_ENVIRONMENT_ID=your_dynamic_environment_id_here
```

#### Frontend Configuration

Create a `.env` file in the `frontend` directory:

```bash
cd frontend
cp env.example .env
```

Edit `.env` with your Dynamic environment ID and encryption key:

```env
VITE_DYNAMIC_ENVIRONMENT_ID=your_dynamic_environment_id_here
VITE_STORAGE_ENCRYPTION_KEY=your_custom_encryption_key_here
```

**Security Note**: The `VITE_STORAGE_ENCRYPTION_KEY` is used to encrypt message history and user data in local storage. Use a strong, unique key for production deployments.

### 3. Get Dynamic.xyz Environment ID

1. Go to [Dynamic.xyz Dashboard](https://app.dynamic.xyz/)
2. Create a new project or select an existing one
3. Copy your Environment ID from the project settings
4. Use this ID in both frontend and backend `.env` files

### 4. Start the Application

#### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:3001`

#### Start Frontend Development Server

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000`

## 🧪 Running Tests

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 🔧 API Endpoints

### Backend API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check endpoint |
| POST | `/verify-signature` | Verify message signature |
| GET | `/history` | Get message history |
| DELETE | `/history` | Clear message history |

#### POST /verify-signature

**Request Body:**
```json
{
  "message": "string",
  "signature": "string"
}
```

**Response:**
```json
{
  "isValid": true,
  "signer": "0xabc123...",
  "originalMessage": "string"
}
```

## 🎨 Features

### Frontend Features

- **Dynamic.xyz Authentication**: Seamless wallet authentication using embedded wallets
- **Message Signing**: Sign custom messages with connected wallet
- **Signature Verification**: Real-time signature verification via backend
- **Message History**: Encrypted local storage of signed messages with verification results
- **Secure Storage**: AES-encrypted local storage for sensitive data protection
- **Responsive Design**: Modern, mobile-friendly UI with gradient backgrounds
- **Error Handling**: Comprehensive error handling and user feedback

### Backend Features

- **Signature Verification**: Uses ethers.js for cryptographic signature verification
- **RESTful API**: Clean REST API with proper HTTP status codes
- **Input Validation**: Robust input validation and error handling
- **Message History**: In-memory storage of verification history
- **CORS Support**: Configured for frontend-backend communication

## 🔐 Security Considerations

- **Signature Verification**: All signatures are verified using ethers.js cryptographic functions
- **Input Validation**: All inputs are validated on both frontend and backend
- **Error Handling**: Sensitive information is not exposed in error messages
- **CORS Configuration**: Properly configured for secure cross-origin requests

## 🚀 Deployment

### Frontend Deployment (Vercel)

1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `cd frontend && vercel`
3. Set environment variables in Vercel dashboard

### Backend Deployment (Render/Railway)

1. Connect your repository to your deployment platform
2. Set environment variables
3. Deploy with Node.js buildpack

## 🐛 Troubleshooting

### Common Issues

1. **Dynamic.xyz Authentication Issues**
   - Ensure your Environment ID is correct
   - Check that your Dynamic project is properly configured

2. **Signature Verification Failures**
   - Ensure the message being verified matches exactly what was signed
   - Check that the signature format is correct (hex string)

3. **CORS Issues**
   - Ensure the frontend proxy is configured correctly
   - Check backend CORS settings

### Debug Mode

Set `NODE_ENV=development` to enable detailed error logging.

## 📝 Development Notes

### Code Architecture

- **Frontend**: React with hooks, component-based architecture
- **Backend**: Express.js with middleware pattern
- **State Management**: React hooks with localStorage persistence
- **Styling**: CSS with modern design patterns and responsive layout

### Key Dependencies

- **Frontend**: React, Vite, Dynamic.xyz SDK, ethers.js, axios, secure-ls
- **Backend**: Express.js, ethers.js, cors, dotenv

### Trade-offs Made

1. **In-memory Storage**: Used in-memory storage for simplicity; production would use a database
2. **Encrypted Local Storage**: Message history stored in AES-encrypted localStorage; could be backed by a database
3. **Single Environment**: Designed for single environment; could be extended for multi-tenant

### Areas for Improvement

1. **Database Integration**: Add PostgreSQL/MongoDB for persistent storage
2. **Authentication**: Add JWT tokens for API authentication
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Monitoring**: Add logging and monitoring (e.g., Winston, Sentry)
5. **Multi-chain Support**: Extend to support multiple blockchain networks
6. **Batch Verification**: Add support for batch signature verification
