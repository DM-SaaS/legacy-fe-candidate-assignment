## Quickstart

### Dynamic setup
1. Create a Dynamic project/environment and copy your `environmentId`.
2. Allow `http://localhost:5173` in **Allowed Origins** in the Dynamic dashboard.
3. Enable **Embedded Wallets** for EVM.

### Backend
```bash
cd backend
cp .env.example .env
# .env: CORS_ORIGIN=http://localhost:5173
pnpm i
pnpm dev
```

### Frontend
```bash
cd frontend
cp .env.example .env
# .env:
# VITE_DYNAMIC_ENVIRONMENT_ID=<your-environment-id>
# VITE_API_BASE=http://localhost:4000
pnpm i
pnpm dev
```