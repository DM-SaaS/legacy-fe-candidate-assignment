# Dynamic Headless - Message Signer & Verifier
Authenticate **headlessly** with Dynamic (email OTP), create/use an **embedded EVM wallet**, sign any message in the browser, and verify the signature on a Node/Express backend using **ethers**. Signed messages are stored in **localStorage**.

## Features
- Headless email OTP auth (no widget)
- Embedded wallet creation & address display
- Sign arbitrary text messages (EIP-191 personal_sign)
- Backend verification (recover signer with `ethers.verifyMessage`)
- Result display (valid/invalid + signer address)
- Local history with live updates (persisted in `localStorage`)
- TypeScript throughout; simple tests for backend

## Tech Stack
- **Frontend:** React 18 + Vite + TypeScript, `@dynamic-labs/sdk-react-core`, `@dynamic-labs/ethereum`
- **Backend:** Node 18+, Express, `ethers@v6`, Zod
- **Auth/Wallet:** Dynamic.xyz Headless Email OTP + Embedded Wallets (EVM)
- **Tests:** Vitest + Supertest (backend)

## Get Started
### 1. Prerequisites
 - **Node 18**
 - **Dynamic Environment ID**
   * Enable **Authentication → Headless Email OTP**
   * Enable **Wallets → Embedded (EVM)**

### 2. Backend Setup
```
cd backend
npm install
```
- Create a .env file
```
PORT=4000
CORS_ORIGIN=http://localhost:5173
```
- Start the backend:
```
npm run dev
```

### 3. Frontend Setup
```
cd ../frontend
npm install
```
- Create a .env file
```
VITE_DYNAMIC_ENV_ID=env_xxxxxxxxxxxxxxxxx
VITE_API_BASE=http://localhost:4000/api
```
- Start the backend:
```
npm run dev
```

### 4. Test backend without the frontend
- Generate a real signature with Node
```
node --input-type=module -e "
  import { Wallet } from 'ethers';
  const w = Wallet.createRandom();
  const msg = 'hello backend';
  const sig = await w.signMessage(msg);
  console.log('ADDRESS=' + w.address);
  console.log('MESSAGE=' + msg);
  console.log('SIGNATURE=' + sig);
"
```
- Call the API

 **curl**
```
curl -X POST "http://localhost:4000/api/verify-signature" \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"hello backend\",\"signature\":\"0xPASTE_SIGNATURE\"}"
```
**PowerShell**
```
$BODY = @{ message = "hello backend"; signature = "0xPASTE_SIGNATURE" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "http://localhost:4000/api/verify-signature" -ContentType "application/json" -Body $BODY
```
- Expected
```
{ "isValid": true, "signer": "0x...ADDRESS...", "originalMessage": "hello backend" }
```