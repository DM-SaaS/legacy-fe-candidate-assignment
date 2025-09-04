# Web3 Message Signer & Verifier

A full-stack Web3 app using **React + Dynamic.xyz Headless Embedded Wallet** (frontend) and **Node.js + Express** (backend).

---

## 🎯 Objective

- Authenticate users via Dynamic.xyz headless embedded wallet (email OTP, no widget).
- Allow users to sign custom messages.
- Send signed messages to backend for verification.
- Backend verifies signature and responds with validity and signer address.
- Show signing history locally.

---

## 🧩 Frontend (`/frontend`)

- **Tech:** React 18+, TypeScript, TailwindCSS, Dynamic.xyz SDK.
- **Features:**
  - Headless email OTP authentication (Dynamic.xyz).
  - Display connected wallet address.
  - Form to input and sign custom messages.
  - Submit `{ message, signature }` to backend.
  - Show verification result (validity, signer address).
  - Local history of signed messages (persisted in localStorage).
  - Responsive, modern UI.

### Setup

```bash
cd frontend
npm install
npm run dev
```

- Configure `.env`:
  ```
  VITE_DYNAMIC_ENVIRONMENT_ID=your_dynamic_env_id
  VITE_BACKEND_URL=http://localhost:4000
  ```

---

## 🌐 Backend (`/backend`)

- **Tech:** Node.js, Express, TypeScript, ethers.js.
- **Features:**
  - REST API endpoint: `POST /verify-signature`
    - Accepts `{ message: string, signature: string }`
    - Uses ethers.js to recover signer and validate signature.
    - Returns `{ isValid, signer, originalMessage }`
  - No database required (stateless).
  - CORS enabled for frontend communication.
  - Test suite with Vitest and Supertest.

### Setup

```bash
cd backend
npm install
npm run dev
```

- Configure `.env`:
  ```
  PORT=4000
  CORS_ORIGIN=http://localhost:3000
  ```

- Run tests:
  ```bash
  npm test
  ```

---

## 🚀 Bonus Features

- **Multi-factor authentication (MFA):** Optionally implement headless MFA via Dynamic.xyz.
- **Deployment:** Easily deployable to Vercel (frontend) and Render (backend).

---

## 📝 Trade-offs & Improvements

- **No DB:** Message history is local only; not shared across devices.
- **Error Handling:** Basic error feedback; could be extended for more granular UX.
- **Extensibility:** Modular codebase for easy addition of roles, message types, or advanced auth.

---

## ✅ Evaluation Focus

| Area                | Evaluated On                                                      |
|---------------------|-------------------------------------------------------------------|
| React architecture  | Component design, state flow, hooks, separation of concerns       |
| Dynamic.xyz usage   | Clean login, wallet context management, signing flow              |
| Node.js + Express   | REST API correctness, signature validation logic, modularity      |
| Code quality        | Readability, organization, error handling, TypeScript use         |
| User experience     | Clear flows, responsive feedback, intuitive UI                    |
| Extensibility       | Evidence of scalable thought (auth, roles, message types)         |
| Design              | Beautiful, modern, and intuitive UX                              |

---

## 📦 Folder Structure

```
/frontend   # React app (Dynamic.xyz, signing UI, history)
/backend    # Express API (signature verification)
```

---

## 🖇️ Useful Links

- [Dynamic.xyz Headless Docs](https://docs.dynamic.xyz/headless/headless-email)
- [Dynamic.xyz MFA Docs](https://docs.dynamic.xyz/headless/headless-mfa)

---

## 🏁 How to Run Locally

1. Start backend:  
   ```bash
   cd backend && npm install && npm run dev
   ```
2. Start frontend:  
   ```bash
   cd frontend && npm install && npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

**Feel free to reach out with questions or suggestions!**