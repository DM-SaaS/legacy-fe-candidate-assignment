# Web3 Message Signer & Verifier

A full-stack Web3 application for signing and verifying messages using Dynamic.xyz's headless wallet implementation.

## Overview

This project demonstrates:

- Headless email authentication with Dynamic.xyz (custom UI, no widget)
- Message signing with replay attack prevention using nonces
- Backend signature verification with ethers.js
- Multi-factor authentication (TOTP-based)
- Clean architecture with layered separation of concerns
- shadcn/ui for the front-end components
- Auth Guard (frontend protection) : guards routes/pages, verifies authentication, and redirects to login if unauthenticated.

**Stack:** React 19 + TypeScript, Vite, Zustand, TailwindCSS | Node.js, Express 5, ethers.js v6

## Quick Start

### Prerequisites

- Node.js 18+
- pnpm
- Dynamic.xyz account ([Get Environment ID](https://www.dynamic.xyz))

### Backend Setup

```bash
cd backend
pnpm install
cp .env.example .env  # Optional

pnpm lint && pnpm test  # Verify setup (23 tests)
pnpm dev                # Start on http://localhost:3001
```

### Frontend Setup

```bash
cd frontend
pnpm install
cp .env.example .env
```

Edit `.env` and add your Dynamic credentials:

```
VITE_DYNAMIC_ENVIRONMENT_ID=your_id_here
VITE_API_URL=http://localhost:3001
```

```bash
pnpm lint && pnpm test  # Verify setup (26 tests)
pnpm dev                # Start on http://localhost:5173
```

## Project Structure

```
backend/src/
├── index.ts                              # Server entry point
├── routes/
│   ├── getNonce.ts                       # GET /nonce
│   ├── verifySignature.ts                # POST /verify-signature
│   └── middleware/
│       └── errorHandler.ts               # Global error middleware
├── domain/
│   ├── errors/
│   │   └── InvalidSignatureError.ts      # Domain error
│   ├── services/
│   │   ├── nonceService.ts               # Nonce generation & validation
│   │   └── verificationService.ts        # Signature verification
│   ├── types/
│   │   └── index.ts                      # Domain types
│   └── usecases/
│       ├── generateNonceUseCase.ts       # Use case: generate a nonce
│       └── verifySignatureUseCase.ts     # Use case: verify a signature
└── tests/
    ├── nonceService.test.ts
    ├── verificationService.test.ts
    └── verifySignature.test.ts

frontend/src/
├── app/
│   ├── main.tsx                          # App entry + RouterProvider
│   ├── login/
│   │   ├── layout.tsx
│   │   ├── otp/
│   │   │   └── page.tsx                  # OTP page
│   │   └── sign-in/
│   │       └── page.tsx                  # Email sign-in page
│   └── portal/
│       ├── layout.tsx
│       ├── history/
│       │   └── page.tsx
│       ├── settings/
│       │   └── page.tsx
│       └── signature/
│           └── page.tsx
├── components/
│   ├── navigation/
│   │   ├── header.tsx
│   │   └── menu.tsx
│   └── ui/
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── textarea.tsx
├── lib/
│   └── utils.ts
├── routers/
│   ├── appRouter.tsx                     # Router configuration
│   ├── authGuard.tsx                     # Authentication guard
│   └── routes.ts                         # Route definitions
├── services/
│   ├── emailAuthService.ts
│   ├── mfaService.ts
│   └── signatureService.ts
├── stores/                               # Redux store + slices
│   ├── hooks.ts
│   ├── index.ts
│   └── slices/
│       ├── authSlice.ts
│       ├── mfaSlice.ts
│       └── signatureSlice.ts
├── tests/
│   ├── authSlice.test.ts
│   ├── emailAuthService.test.ts
│   ├── mfaService.test.ts
│   ├── mfaSlice.test.ts
│   ├── signatureService.test.ts
│   └── signatureSlice.test.ts
└── types/
    ├── dynamicXyzType.ts
    └── signatureType.ts
```

## Architecture

### Frontend

The frontend follows a light layered architecture:

**Flow:**  
`Component → Store (Redux Toolkit) → Services → Backend`

- **Components:**  
  UI-only components located in `frontend/src/app/` and `frontend/src/components/`.
- **Store:**  
  Uses **Redux Toolkit** (`frontend/src/stores/`) with `slices` and `createAsyncThunk` to orchestrate async flows.
- **Services:**  
  Contains business logic, Dynamic SDK usage, and HTTP calls in `frontend/src/services/`  
  _(no repository layer, no Zod validation)_.
- **Types:**  
  Shared DTOs and interfaces in `frontend/src/types/`.
- **Routing & Guards:**
  - App routing in `frontend/src/routers/appRouter.tsx`
  - Authentication guard in `frontend/src/routers/authGuard.tsx`
- **UI Library:**  
  Built with **shadcn/ui** for consistent, accessible design across login, MFA, and user flows.
- **Tests:**  
  Each layer has clear boundaries and is tested independently in `frontend/src/tests/`.

### Backend

The backend follows a **domain-oriented layering** (no database):

- **Routes:**  
  HTTP endpoints in `backend/src/routes/` and error handling middleware in  
  `backend/src/routes/middleware/errorHandler.ts`.
- **Use Cases:**  
  Core orchestration logic in `backend/src/domain/usecases/`.
- **Services:**  
  Nonce management and signature verification in `backend/src/domain/services/`.
- **Types & Errors:**  
  Domain types in `backend/src/domain/types/` and domain-specific errors in  
  `backend/src/domain/errors/`.
- **Entry Point:**  
  `backend/src/index.ts`
- **Tests:**  
  Unit and integration tests in `backend/src/tests/`.

### Security & Auth Features

- **Headless email authentication** with **Dynamic.xyz**, fully custom UI (no widget).
- **Message signing** with replay-attack prevention using **nonces**.
- **Backend verification** with **ethers.js** to recover signer address and validate authenticity.
- **Multi-factor authentication (TOTP-based)**, optional step post-authentication.
- **Auth Guard (frontend protection)**, guards routes/pages, verifies authentication, and redirects to login if unauthenticated.

## Architecture Overview

### Clean Architecture Principles

### Overview

**Clean architecture principles** adapted to this codebase:

- **Separation of Concerns:**  
  UI, state, domain logic, and HTTP communication are clearly separated.
- **Loose Coupling:**  
  Frontend and backend communicate via **JSON HTTP contracts** (`/nonce`, `/verify-signature`);  
  types are mirrored per layer (no shared package).
- **Extensibility:**  
  Easy to integrate a **database or Redis nonce store** or additional **auth providers** through the service layer.

### Frontend

**Layered flow:**  
`Component → Store (Redux Toolkit) → Services → Backend`

- **Components:**  
  UI-only; no business logic.
- **Store:**  
  Orchestrates authentication and signing flows using `createAsyncThunk`  
  (email/OTP, MFA, message signing).
- **Services:**  
  Contains business logic, **Dynamic SDK** integration, and **HTTP calls**.  
  _(No repository or Zod validation layer.)_
- **UI:**  
  Built with **shadcn/ui** for consistent, accessible design and clean component patterns.
- **Routing & Guard:**  
  Route protection via `authGuard.tsx`, ensuring only authenticated users access protected pages.
- **Testing:**  
  Each layer is independently tested under `frontend/src/tests/`.

### Backend

**Layered flow:**  
`Routes → Use Cases → Domain Services / Types / Errors`

- **Routes:**  
  Handle HTTP endpoints (`/nonce`, `/verify-signature`) and global error handling middleware.
- **Use Cases:**  
  Orchestrate domain logic, connecting routes to underlying services.
- **Domain Services:**  
  Stateless, in-memory **nonce management** (one-time use, 5-minute expiry)  
  and **EIP-191 message verification** via `ethers.verifyMessage`.
- **Domain Types & Errors:**  
  Well-structured type definitions and error classes under `backend/src/domain/`.
- **Infrastructure:**  
  Configurable error middleware; ready to swap nonce storage for **DB** or **Redis**  
  without altering core use cases.

### Summary

This structure ensures:

- **Testability:** Each layer can be tested in isolation.
- **Scalability:** Logic and infrastructure can evolve independently.
- **Maintainability:** Minimal coupling between frontend and backend.
- **Security:** Stateless core with replay protection and MFA-ready design.

## Key Features

### Headless Authentication

- Custom **email/OTP forms** built with **Dynamic.xyz hooks** via `emailAuthService` and `authSlice`  
  (`connectWithEmail`, `verifyOneTimePassword`).
- **No pre-built widget**, authentication flows are orchestrated through **Redux Toolkit thunks**.
- UI built with **shadcn/ui** for a consistent and accessible custom experience.

### Nonce-Based Replay Protection

Each message signing request follows this flow:

1. **Fetch a unique nonce** from the backend  
   → `GET /nonce` (UUID v4 generated via `nonceService.generate()`).
2. **Append the nonce** to the message before signing, e.g.:  
   `"Hello World [nonce:550e8400-...]"` (handled in `signatureService.signMessage`).
3. **Sign the full message** using the connected wallet.
4. **Backend verification:**
   - Extract and validate nonce (`nonceService.extract` → `nonceService.validate`)
   - Enforce **one-time use** and **5-minute expiry**
   - Verify signature via `ethers.verifyMessage`.
5. **UI handling:**
   - Displays the original message (`message`) while signing uses `signedMessage`.
   - Prevents users from submitting messages containing the reserved `"[nonce:"` pattern.

**Why this approach?**  
Simple **EIP-191** message signing, easy to implement, demonstrates **replay-attack prevention**, and works well for PoC or internal tools.  
For production-grade security, prefer **EIP-712 typed data** for better UX and stronger signature semantics.

### Multi-Factor Authentication (MFA)

- Users enroll **MFA (TOTP apps like Google Authenticator)**
  `mfaService` + `mfaSlice`.
- The setup process:
  1. Generates a **TOTP URI/secret** and QR code URL for enrollment.
  2. User scans the QR code and submits a verification code.
  3. Upon success, the device is **enabled and acknowledged**.
- Backup **recovery codes** are generated for account recovery.
- Uses **Dynamic MFA hooks**:
  - `getUserDevices`
  - `addDevice`
  - `authDevice`
  - `completeAcknowledgement`
  - `getRecoveryCodes`

**Summary:**

Implements **Dynamic email/OTP authentication**,  
**nonce-based replay protection** (5-min expiry, one-time use),  
**EIP-191 message verification** with **ethers.js**, and  
**TOTP-based MFA** with recovery codes, all within a clean Redux + shadcn/ui architecture.

## Testing

**Backend:** 23 tests (nonce service, verification logic, API endpoints)
**Frontend:** 26 tests (store, services, repository, components)

```bash
# Run everything
cd backend && pnpm lint && pnpm test
cd frontend && pnpm lint && pnpm test
```

## Technical Decisions

### Why Redux Toolkit over Zustand?

**Redux Toolkit (RTK)** provides centralized slices and `createAsyncThunk` that fit our async flows (email/OTP, MFA, signing).  
It includes built-in **DevTools**, **middleware**, and strong **TypeScript support**, ensuring predictable state transitions and easier debugging.  
While **Zustand** is lighter and simpler, RTK offers the **structure and consistency** needed across `stores/`.

### Why a Separate Service Layer?

The **service layer** isolates business logic and **Dynamic SDK** integration from React components and HTTP concerns.

This makes services:

- **Easier to unit test** (no React dependencies)
- **Reusable** across different contexts
- **Replaceable** without touching the UI or store layers

This separation improves maintainability and supports future extensibility (e.g., new SDKs or APIs).

### Why In-Memory Nonce Storage?

The assignment is **database-free**, so an in-memory map is sufficient to manage **one-time nonces** with a **5-minute expiry**.  
For production, a shared store like **Redis** would:

- Enable **horizontal scaling**
- Preserve **nonce durability**
- Allow **centralized invalidation**

### Why String Concatenation for Nonces?

Appending `"[nonce:...]"` directly to the message is the **simplest way** to demonstrate **replay-attack prevention** with standard **EIP-191** signing.

This approach:

- Is easy to reason about and debug
- Works across wallets that support plain message signing

For production, prefer **EIP-712 typed data**, which improves:

- **User experience (UX)**
- **Domain separation**
- **Signature security**

### Why No Backend Authentication?

Endpoints (`/nonce`, `/verify-signature`) are **intentionally open** for this assignment.  
This is acceptable because:

- **Nonce enforcement** already prevents replay attacks
- No **sensitive data** or **user-specific operations** occur
- The backend acts purely as a **stateless verification utility**

In production, this would be hardened with:

- **API keys or wallet-based authentication**
- **Rate limiting**
- **Monitoring and audit logging**
- **Per-user nonce scopes**

## Trade-offs

### Current Implementation

- **Open backend endpoints:**  
  `GET /nonce` and `POST /verify-signature` (no authentication), with centralized **global error handling**.
- **In-memory nonce store:**  
  Implemented in `backend/src/domain/services/nonceService.ts` — supports **one-time use** and **5-minute expiry**.
- **No rate limiting:**  
  Requests are unrestricted for this assignment.
- **Nonce usage:**  
  Nonce is **appended to the message** and **visible in the wallet prompt**.  
  The frontend blocks any message containing the reserved `"[nonce:"` pattern  
  (`frontend/src/services/signatureService.ts`).
- **Frontend-only authentication:**  
  Email OTP + MFA via **Dynamic.xyz**; no backend-managed sessions.
- **Signature history:**  
  Stored **client-side** in `localStorage`, per user address (no database).

### Production Improvements

- **Backend authentication:**  
  Protect endpoints with **API keys**, **wallet challenge/response**, or **JWT-based auth**.
- **Rate limiting:**  
  Add middleware (e.g., `express-rate-limit`) to prevent spam or brute-force attacks.
- **Redis nonce storage:**  
  Use **Redis** for distributed, persistent nonce storage with **TTL** and **atomic one-time use** guarantees.
- **Database persistence:**  
  Store message/signature history and **audit logs** in a database for traceability.
- **EIP-712 typed data signing:**  
  Replace string concatenation with **typed structured data** for better UX and security.
- **WebSocket / Server-Sent Events (SSE):**  
  Enable real-time verification status updates and automatic history refresh on the frontend.
- **Next.js (Frontend & Backend):**  
  Migrate the current React + Node/Express setup to Next.js to unify the frontend and backend.  
  This would allow reusing existing TypeScript models and types across both layers,  
  and provide a cleaner structure with integrated API routes.

## API Endpoints

**GET /nonce**
Returns a fresh nonce for message signing.

**POST /verify-signature**
Verifies a signed message with nonce validation.

```json
{
  "message": "Hello World [nonce:550e8400-...]",
  "signature": "0xabc..."
}
```
