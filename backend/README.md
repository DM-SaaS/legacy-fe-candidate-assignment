# Backend (Node + Express + TypeScript)

## Stack
- Express + CORS
- viem for signature recovery
- zod validation
- Vitest + Supertest tests

## Run
```bash
npm install
npm run dev   # http://localhost:3001
```

## API
### POST /verify-signature
**Request:**
```json
{
  "message": "Hello Dynamic",
  "signature": "0x...",
  "address": "0xabc123..."
}
```
**Response:**
```json
{
  "isValid": true,
  "signer": "0xabc123...",
  "originalMessage": "Hello Dynamic"
}
```

## Tests
```bash
npm test
```
