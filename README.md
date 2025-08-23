# Web3 Message Signer & Verifier

A full-stack Web3 application for signing and verifying messages using Dynamic.xyz embedded wallet integration. This application provides a secure and user-friendly interface for Web3 message signing and verification with professional-grade development practices.

## 🚀 Quick Setup

### Prerequisites
- **Node.js** 18+ 
- **pnpm** 8+ (Package Manager)
- **Dynamic.xyz Account** (for wallet integration)

### Required Main Packages
The following are the core dependencies that power this application:

**Frontend:**
- `@dynamic-labs/sdk-react-core` - Dynamic.xyz wallet integration
- `react` - UI framework
- `vite` - Development and build tool
- `tailwindcss` - Styling framework

**Backend:**
- `express` - Web server framework
- `ethers` - Ethereum signature verification
- `cors` - Cross-origin resource sharing
- `zod` - Runtime type validation

**Development:**
- `typescript` - Type safety
- `vitest` - Testing framework
- `eslint` - Code linting
- `prettier` - Code formatting

*Note: All other dependencies are automatically installed when you run the installation commands.*

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd verify_sign_app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Setup environment variables**
   ```bash
   # Copy environment templates
   cp .env.example .env
   cp api/.env.example api/.env
   ```

4. **Configure environment variables**
   
   **Frontend (.env):**
   ```bash
   VITE_DYNAMIC_ENVIRONMENT_ID=your_dynamic_environment_id_here
   VITE_API_BASE_URL=http://localhost:3001
   ```
   
   **Backend (api/.env):**
   ```bash
   PORT=3001
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:5173
   ```

## 🏃‍♂️ How to Run

### Development Mode
```bash
# Start both frontend and backend concurrently
pnpm dev

# Or start individually:
pnpm dev:frontend  # Frontend only (http://localhost:5173)
pnpm dev:backend   # Backend only (http://localhost:3001)
```

### Production Mode
```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

### Other Useful Commands
```bash
# Type checking
pnpm type-check

# Linting
pnpm lint
pnpm lint:fix

# Code formatting
pnpm format

# Clean build artifacts
pnpm clean
```

## 📁 Folder Structure

```
verify_sign_app/
├── 📁 api/                     # Backend (Express.js + TypeScript)
│   ├── 📁 controllers/         # Route handlers and business logic
│   ├── 📁 middlewares/         # Express middleware (CORS, rate limiting, etc.)
│   ├── 📁 routes/              # API route definitions
│   ├── 📁 types/               # Backend TypeScript type definitions
│   ├── 📁 utils/               # Backend utility functions
│   ├── 📁 __tests__/           # Backend test files
│   ├── 📄 app.ts               # Express application setup
│   ├── 📄 server.ts            # Server entry point
│   ├── 📄 tsconfig.json        # Backend TypeScript configuration
│   └── 📄 .env.example         # Backend environment variables template
│
├── 📁 src/                     # Frontend (React + TypeScript)
│   ├── 📁 components/          # Reusable UI components
│   │   ├── 📁 ErrorBoundary/   # Error handling component
│   │   ├── 📁 LoadingSpinner/  # Loading state component
│   │   ├── 📁 LoginModal/      # Authentication modal
│   │   ├── 📁 MessageHistory/  # Message history display
│   │   ├── 📁 MessageSigningForm/ # Message signing interface
│   │   ├── 📁 NotFound/        # 404 page component
│   │   ├── 📁 ProtectedRoute/  # Route protection component
│   │   ├── 📁 PublicRoute/     # Public route component
│   │   └── 📁 WalletHeader/    # Wallet connection header
│   ├── 📁 hooks/               # Custom React hooks
│   ├── 📁 pages/               # Page components (Dashboard, Login)
│   ├── 📁 services/            # API services and external integrations
│   ├── 📁 types/               # Frontend TypeScript type definitions
│   ├── 📁 utils/               # Frontend utility functions
│   ├── 📁 constants/           # Application constants
│   ├── 📁 icons/               # Icon components
│   ├── 📁 __tests__/           # Frontend test files
│   ├── 📄 App.tsx              # Main application component
│   ├── 📄 main.tsx             # Frontend entry point
│   └── 📄 index.css            # Global styles
│
├── 📁 public/                  # Static assets (favicon, images)
├── 📁 __mocks__/               # Test mocks for external libraries
├── 📄 package.json             # Project dependencies & scripts
├── 📄 tsconfig.json            # Frontend TypeScript configuration
├── 📄 vite.config.ts           # Vite build configuration
├── 📄 vitest.config.ts         # Frontend test configuration
├── 📄 vitest.config.backend.ts # Backend test configuration
├── 📄 tailwind.config.js       # Tailwind CSS configuration
├── 📄 postcss.config.cjs       # PostCSS configuration
├── 📄 index.html               # HTML template
└── 📄 README.md                # Project documentation
```

## ✅ How to Check

### Verify Installation
```bash
# Check if all dependencies are installed
pnpm list

# Verify TypeScript configuration
pnpm type-check

# Check for linting issues
pnpm lint
```

### Verify Application is Running
1. **Frontend Check:** Navigate to `http://localhost:5173`
   - You should see the login page
   - Dynamic.xyz wallet integration should be functional

2. **Backend Check:** Navigate to `http://localhost:3001/api/health`
   - Should return: `{"status": "OK", "timestamp": "..."}`

3. **API Endpoints Check:**
   ```bash
   # Test signature verification endpoint
   curl -X POST http://localhost:3001/api/verify-signature \
     -H "Content-Type: application/json" \
     -d '{"message":"test","signature":"0x..."}'
   ```

## 🧪 How to Run Tests

### Run All Tests
```bash
# Run all tests (frontend + backend)
pnpm test

# Run tests and generate coverage report
pnpm test:coverage

# Run tests in watch mode
pnpm test:watch
```

### Run Tests by Environment
```bash
# Frontend tests only
pnpm test:frontend

# Backend tests only
pnpm test:backend

# Run tests once (CI mode)
pnpm test:run
```

### Test with UI Interface
```bash
# Launch Vitest UI for interactive testing
pnpm test:ui
```

### Test Coverage
```bash
# Generate detailed coverage report
pnpm test:coverage
# View coverage report in browser: coverage/index.html
```

### Test Structure
- **Frontend Tests:** `src/__tests__/`
  - Component tests
  - Hook tests  
  - Integration tests
  - Service tests

- **Backend Tests:** `api/__tests__/`
  - Endpoint tests
  - Controller tests
  - Middleware tests

## 🏗️ Architecture Overview

### Frontend Stack
- **React 18+** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Vite** - Fast development and building
- **Tailwind CSS** - Utility-first styling
- **Dynamic.xyz** - Embedded wallet integration
- **React Router** - Client-side routing
- **Vitest** - Testing framework

### Backend Stack
- **Express.js** - REST API server
- **TypeScript** - Type-safe backend development
- **ethers.js** - Ethereum signature verification
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API protection
- **Helmet** - Security headers
- **Morgan** - HTTP request logging


## � API Endpoints

### Health Check
```
GET /api/health
Response: {"status": "OK", "timestamp": "2025-01-01T00:00:00.000Z"}
```

### Verify Signature
```
POST /api/verify-signature
Content-Type: application/json

Request Body:
{
  "message": "Hello, Web3!",
  "signature": "0x..."
}

Response:
{
  "isValid": true,
  "signer": "0xabc123...",
  "originalMessage": "Hello, Web3!"
}
```

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
# Build the frontend
pnpm build:frontend

# Deploy the dist/ folder to your hosting platform
# The build output will be in the 'dist' directory
```

### Backend Deployment (Railway/Render/Heroku)
```bash
# Build the backend
pnpm build:backend

# The compiled backend will be in api/dist/
# Use 'pnpm start' as your start command in production
```

### Environment Variables for Production
Make sure to set the following environment variables in your production environment:

**Frontend:**
- `VITE_DYNAMIC_ENVIRONMENT_ID` - Your Dynamic.xyz environment ID
- `VITE_API_BASE_URL` - Your production API URL

**Backend:**
- `PORT` - Server port (usually provided by hosting platform)
- `NODE_ENV=production`
- `CORS_ORIGIN` - Your frontend domain


## 📝 Troubleshooting

### Common Issues

**1. Dynamic.xyz Integration Issues**
- Ensure `VITE_DYNAMIC_ENVIRONMENT_ID` is correctly set
- Check Dynamic.xyz dashboard for environment configuration
- Verify wallet connection in browser developer tools

**2. CORS Errors**
- Ensure `CORS_ORIGIN` in backend matches frontend URL
- Check that both frontend and backend are running
- Verify API base URL configuration

**3. Test Failures**
- Run `pnpm clean` and reinstall dependencies
- Check that all environment variables are set
- Ensure mocks are properly configured in `__mocks__` directory

**4. Build Issues**
- Run `pnpm type-check` to identify TypeScript errors
- Check for missing dependencies with `pnpm list`
- Clear cache and rebuild: `pnpm clean && pnpm install && pnpm build`

### Getting Help
- Check the console for detailed error messages
- Review the test output for specific failure information
- Ensure all prerequisites are installed and configured correctly



## 📄 License

MIT License - see LICENSE file for details.

---

Built with ❤️ using modern Web3 technologies.
