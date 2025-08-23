import '@testing-library/jest-dom';
import { beforeAll, afterEach, afterAll, vi } from 'vitest';
import { server } from './mocks/server';

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'warn' });
});

afterEach(() => {
  server.resetHandlers();
  vi.clearAllMocks();
});

afterAll(() => {
  server.close();
});

vi.mock('import.meta', () => ({
  env: {
    VITE_API_BASE_URL: 'http://localhost:3001',
    MODE: 'test',
  },
}));

Object.defineProperty(window, 'crypto', {
  value: {
    randomUUID: () => 'test-uuid-' + Math.random().toString(36).substr(2, 9),
  },
});

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

export { localStorageMock };

const originalError = console.error;
console.error = (...args: any[]) => {
  if (
    typeof args[0] === 'string' &&
    args[0].includes('Warning: ReactDOM.render is no longer supported')
  ) {
    return;
  }
  originalError.call(console, ...args);
};

// Mock WalletBook
vi.mock('@dynamic-labs/wallet-book', () => ({
  useWalletBookContext: () => ({
    wallets: [],
    getWalletIcon: vi.fn().mockReturnValue(null)
  }),
  WalletIcon: ({ walletKey }: { walletKey: string }) => 
    `<div data-testid="wallet-icon-${walletKey}"></div>`
}));
