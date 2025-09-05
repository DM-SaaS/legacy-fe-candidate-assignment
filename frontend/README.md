# Frontend (React + Vite + TS)
# Frontend (React + Vite + TypeScript)

## Stack
- React 18 + Vite
- Dynamic.xyz headless SDK
- Axios, Zod

## Setup
```bash
cp .env.example .env
# Set VITE_DYNAMIC_ENV_ID and VITE_API_BASE
npm install
npm run dev   # http://localhost:5173
```

## Features
- Headless OTP login with Dynamic
- Show wallet address
- Sign custom message
- Send to backend for verification
- Display result and keep history

## Troubleshooting
- Ensure backend runs at VITE_API_BASE
- Add http://localhost:5173 to Dynamic Allowed Origins
