# Web3 Message Signer & Verifier

This project is a full-stack application that allows users to sign messages with their Ethereum wallet and verify signatures using a backend API.

## Project Structure

- **frontend/**: React app for user interaction, wallet connection, signing messages, and viewing local history.
- **backend/**: Express API for verifying Ethereum signatures.

## Features

- Email-based OTP login and wallet creation via Dynamic.xyz.
- Sign messages with your wallet and verify them.
- Local history of signed messages.
- Signature verification using [ethers.js](https://docs.ethers.org/).

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

---

## Backend Setup

1. Install dependencies:

   ```sh
   cd backend
   npm install
   ```

2. Configure environment variables in `.env` (see `.env` for example):

   ```
   PORT=4000
   CORS_ORIGIN=http://localhost:3000
   ```

3. Start the backend server:

   ```sh
   npm run dev
   ```

   The API will be available at `http://localhost:4000`.

4. Run backend tests:

   ```sh
   npm test
   ```

---

## Frontend Setup

1. Install dependencies:

   ```sh
   cd frontend
   npm install
   ```

2. Copy `.env.example` to `.env` and set your Dynamic environment ID and backend URL:

   ```
   VITE_DYNAMIC_ENVIRONMENT_ID=your_dynamic_env_id
   VITE_BACKEND_URL=http://localhost:4000
   ```

3. Start the frontend development server:

   ```sh
   npm run dev
   ```

   The app will be available at `http://localhost:3000`.

---

## Usage

1. Open the frontend in your browser.
2. Log in with your email (OTP).
3. Sign a message with your wallet.
4. View verification results and local history.

---

## Tech Stack

- **Frontend**: React, Vite, TailwindCSS, Dynamic.xyz SDK
- **Backend**: Express, ethers.js, TypeScript

---

## License

MIT