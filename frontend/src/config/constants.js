export const CONFIG = {
    API_BASE_URL: window.location.hostname === "localhost"
        ? "http://localhost:3001"
        : process.env.REACT_APP_API_URL || "https://backend-three-woad-26.vercel.app",
    DYNAMIC_ENV_ID: "live_08ba90b2-2b00-47a5-8a52-6b5b5b8b8b8b",
    MAX_MESSAGE_LENGTH: 1000,
    MAX_SIGNATURES_HISTORY: 50,
};

export const PRESET_MESSAGES = [
    "Hello, Web3 world!",
    "I verify my identity with this signature",
    "Authenticating for secure access",
    "This message confirms my wallet ownership",
];

export const CHAIN_NAMES = {
    "0x1": "Ethereum Mainnet",
    "0x5": "Goerli Testnet",
    "0x89": "Polygon Mainnet",
    "0x13881": "Mumbai Testnet",
};
