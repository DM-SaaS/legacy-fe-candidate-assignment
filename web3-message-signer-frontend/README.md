# Web3 Message Signer Frontend

A modern React application for signing and verifying Ethereum messages using Dynamic.xyz embedded wallet technology.

## Features

- **Wallet Connection**: Connect Ethereum wallets using Dynamic.xyz SDK
- **Message Signing**: Sign custom messages with your connected wallet
- **Signature Verification**: Verify message signatures against the backend API
- **History Tracking**: Maintain a local history of all signatures and verifications
- **Responsive Design**: Modern UI built with Tailwind CSS
- **TypeScript Ready**: Full TypeScript support with proper type definitions

## Technology Stack

- **React 18+**: Latest React features and hooks
- **Vite**: Fast build tool and development server
- **Dynamic.xyz**: Web3 wallet authentication and management
- **Tailwind CSS**: Utility-first CSS framework
- **Ethers.js**: Ethereum library for message signing
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Dynamic.xyz account and environment ID
- Backend API running (see backend README)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd web3-message-signer-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Edit `.env.local` with your configuration:
```env
VITE_DYNAMIC_ENVIRONMENT_ID=your_dynamic_environment_id_here
VITE_BACKEND_API_URL=http://localhost:5000
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Navigation and wallet connection
│   ├── Home.jsx        # Landing page with message signing
│   ├── VerifySignature.jsx  # Signature verification form
│   ├── SignatureHistory.jsx # Signature history and management
│   └── Footer.jsx      # Application footer
├── contexts/           # React contexts
│   ├── WalletContext.jsx    # Wallet state management
│   └── SignatureContext.jsx # Signature history management
├── services/           # API services
│   └── api.js         # Backend API communication
├── config/            # Configuration files
│   └── dynamic.js     # Dynamic.xyz configuration
├── App.jsx            # Main application component
└── index.css          # Global styles and Tailwind
```

## Key Components

### WalletContext
Manages wallet connection state, provides message signing functionality, and handles wallet operations.

### SignatureContext
Manages signature history, verification state, and provides methods for signature operations.

### API Service
Handles communication with the backend API for signature verification and statistics.

## Usage

1. **Connect Wallet**: Use the Dynamic.xyz connect button to connect your Ethereum wallet
2. **Sign Messages**: On the home page, enter a message and sign it with your wallet
3. **Verify Signatures**: Use the verify page to check signature authenticity
4. **View History**: Browse your signature history with filtering and search options

## Configuration

### Dynamic.xyz Setup
1. Create an account at [Dynamic.xyz](https://app.dynamic.xyz/)
2. Create a new project
3. Copy your environment ID to `.env.local`

### Backend API
Ensure your backend API is running and accessible at the URL specified in `VITE_BACKEND_API_URL`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Check the backend README for API documentation
- Review Dynamic.xyz documentation for wallet setup
- Open an issue in the repository
