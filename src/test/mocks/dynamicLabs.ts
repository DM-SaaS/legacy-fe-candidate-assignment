import { vi } from 'vitest';

// Mock user object for testing
export const mockUser = {
  userId: 'test-user-id',
  email: 'test@example.com',
  verifiedCredentials: [],
  firstName: 'Test',
  lastName: 'User',
};

// Mock wallet object for testing
export const mockWallet = {
  address: '0x1234567890123456789012345678901234567890',
  chain: 'ETH',
  connector: {
    name: 'MetaMask',
  },
  signMessage: vi.fn().mockResolvedValue('0x' + 'a'.repeat(130)),
};

// Mock Dynamic Context
export const mockDynamicContext = {
  user: null as any,
  primaryWallet: null as any,
  isAuthenticated: false,
  setShowAuthFlow: vi.fn(),
  setShowDynamicUserProfile: vi.fn(),
  handleLogOut: vi.fn(),
  walletConnectors: [],
};

// Mock hooks from Dynamic Labs SDK
export const useDynamicContext = vi.fn(() => mockDynamicContext);

export const useConnectWithOtp = vi.fn(() => ({
  connectWithEmail: vi.fn().mockResolvedValue(undefined),
  verifyOneTimePassword: vi.fn().mockResolvedValue(undefined),
}));

export const useSocialAccounts = vi.fn(() => ({
  signInWithSocialAccount: vi.fn().mockResolvedValue(undefined),
  isProcessing: false,
  error: null,
}));

export const useWalletOptions = vi.fn(() => ({
  walletOptions: [
    {
      key: 'metamask',
      name: 'MetaMask',
      icon: 'https://example.com/metamask-icon.png',
    },
  ],
  selectWalletOption: vi.fn().mockResolvedValue(undefined),
}));

export const usePromptMfaAuth = vi.fn(() => vi.fn().mockResolvedValue(undefined));

export const useAuthenticatePasskeyMFA = vi.fn(() => vi.fn().mockResolvedValue(undefined));

export const useMfa = vi.fn(() => ({
  authenticateDevice: vi.fn().mockResolvedValue(undefined),
}));

// WalletBook context mock
export const mockWalletBookContext = {
  wallets: [],
  getWalletIcon: vi.fn().mockReturnValue(null)
};

export const useWalletBookContext = vi.fn(() => mockWalletBookContext);

// Helper function to set authenticated state
export const setMockAuthenticated = (authenticated: boolean, user = mockUser, wallet = mockWallet) => {
  mockDynamicContext.user = authenticated ? user : null;
  mockDynamicContext.primaryWallet = authenticated ? wallet : null;
  mockDynamicContext.isAuthenticated = authenticated;
  
  useDynamicContext.mockReturnValue({
    ...mockDynamicContext,
    user: authenticated ? user : null,
    primaryWallet: authenticated ? wallet : null,
    isAuthenticated: authenticated,
  });
};

// Helper function to reset mocks
export const resetDynamicMocks = () => {
  mockDynamicContext.user = null;
  mockDynamicContext.primaryWallet = null;
  mockDynamicContext.isAuthenticated = false;
  
  vi.clearAllMocks();
};
