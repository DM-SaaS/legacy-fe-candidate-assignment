## Web3 Message Signer & Verifier
React (Vite + TS) client + Express backend using Dynamic headless email auth. Sign arbitrary messages, send to backend, verify signature, and view a local history.

### What it does
- Email OTP auth via Dynamic headless flow (embedded wallet)
- Sign any text message in the browser
- Backend verifies with `ethers` and returns signer + validity
- Local (browser) history of signed messages

### Run it
In one terminal (server):
```
cd server
npm install
npm run dev   # Starts Express API (default localhost:3001 or as configured)
```
In another (client):
```
cd client
npm install
npm run dev   # Starts Vite dev server (default http://localhost:5173)
```

Create `.env` file and fill required values as per .env.example file (e.g. `VITE_DYNAMIC_ENV_ID=` in `client/.env`).

### API (server)
`POST /verify-signature` body: `{ message: string, signature: string }`
Response: `{ isValid: boolean, signer: string, originalMessage: string }`

### Formatting
Run Prettier in either package:
```
cd client && npm run format
cd server && npm run format
```
Check only:
```
npm run format:check
```

### Tech
React 18, Dynamic headless auth, Tailwind CSS, React Query, Express, ethers v6, TypeScript.

### Testing (server)
Server tests use Vitest + Supertest.

Run once:
```
cd server
npm run test
```

Add more tests in `server/tests/*.test.ts`.

### Deployment
Production deployments:

- Client (web app): https://client-pwya.onrender.com
- Backend (API): https://legacy-fe-candidate-assignment-9l42.onrender.com

### Future ideas (optional)
- Add tests & ESLint
- Persist history server-side
- MFA / additional auth factors
