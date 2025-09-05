# Web3 Message Signer & Verifier (Headless Dynamic)

A full-stack Web3 app that demonstrates headless authentication with Dynamic.xyz Embedded Wallets, message signing on the frontend, and signature verification on a Node.js + Express backend using viem.

## Features
- Headless email OTP authentication (no widget)
- Auto-created embedded wallet
- Sign custom messages from frontend
- Backend verifies signatures using viem
- Local history of signed messages in localStorage
- TypeScript across stack with tests

## Prerequisites
- Node.js 18+
- Dynamic.xyz project (environment ID)
- Vercel/Render accounts for deployment (optional)

## Setup Steps

### Backend
```bash
cd backend
npm install
npm run dev   # runs at http://localhost:3001
```
Check health:
```bash
curl http://localhost:3001/health
```

Run tests:
```bash
npm test
```

### Frontend
```bash
cd frontend
cp .env.example .env
# edit .env with your values
npm install
npm run dev   # runs at http://localhost:5173
```

## End-to-End Flow
1. Login with headless email OTP
2. View connected wallet address
3. Sign a custom message
4. Backend verifies and responds
5. UI shows result and stores history

