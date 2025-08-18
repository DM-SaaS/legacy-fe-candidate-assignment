# Legacy FE Candidate Assignment – Frontend

This frontend project uses **React** with **Vite** for fast development and hot module replacement (HMR).  
It is designed as part of the Legacy FE Candidate Assignment.

## Getting Started

### Prerequisites

- Node.js (v18 or above recommended)
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```

The app will be available at [http://localhost:5173](http://localhost:5173) by default.

### Building for Production

```bash
npm run build
# or
yarn build
```

### Linting

```bash
npm run lint
# or
yarn lint
```

## Project Structure

- `src/` – Main source code for the React app
- `public/` – Static assets
- `vite.config.js` – Vite configuration
- `.eslintrc` – ESLint configuration

## ESLint Configuration

This project includes a minimal ESLint setup.  
For production use, consider expanding the configuration and using TypeScript with type-aware lint rules.  
See the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for more info.
