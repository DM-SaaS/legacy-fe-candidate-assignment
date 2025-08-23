import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { DynamicContextProvider } from '@dynamic-labs/sdk-react-core';
import { Toaster } from 'react-hot-toast';

// Test environment ID for Dynamic Labs
const TEST_ENVIRONMENT_ID = 'test-env-id';

interface AllTheProvidersProps {
  children: React.ReactNode;
}

const AllTheProviders: React.FC<AllTheProvidersProps> = ({ children }) => {
  return (
    <DynamicContextProvider
      settings={{
        environmentId: TEST_ENVIRONMENT_ID,
        walletConnectors: [],
      }}
    >
      <BrowserRouter>
        {children}
        <Toaster />
      </BrowserRouter>
    </DynamicContextProvider>
  );
};

const customRender = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react';
export { customRender as render };

// Test utilities
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));

// Mock data generators
export const generateMockSignature = () => '0x' + 'a'.repeat(130);
export const generateMockAddress = () => '0x1234567890123456789012345678901234567890';
export const generateMockMessage = () => 'Test message for signing';

// Test helpers for localStorage
export const mockLocalStorage = () => {
  const store: Record<string, string> = {};
  
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      Object.keys(store).forEach(key => delete store[key]);
    },
    store,
  };
};
