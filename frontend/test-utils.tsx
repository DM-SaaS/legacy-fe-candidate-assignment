import { createContext, ReactNode } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { SignedMessagesProvider } from './signed-messages.context';

// Create a mock context that mimics the DynamicContext structure
export const MockDynamicContext = createContext<{ user: any; primaryWallet?: any } | null>(null);

// Mock provider component for testing
export const MockDynamicContextProvider = ({ 
  children, 
  user,
  primaryWallet 
}: { 
  children: ReactNode; 
  user: any;
  primaryWallet?: any;
}) => {
  return (
    <MockDynamicContext.Provider value={{ user, primaryWallet }}>
      {children}
    </MockDynamicContext.Provider>
  );
};

// Custom render function that wraps components with mock context
// Uses React Testing Library's wrapper pattern
export const renderWithMockContext = (
  ui: ReactNode,
  user: any,
  options?: Omit<RenderOptions, 'wrapper'> & { primaryWallet?: any }
) => {
  const { primaryWallet, ...renderOptions } = options || {};
  const Wrapper = ({ children }: { children: ReactNode }) => (
    <SignedMessagesProvider>
      <MockDynamicContextProvider user={user} primaryWallet={primaryWallet}>
        {children}
      </MockDynamicContextProvider>
    </SignedMessagesProvider>
  );

  return render(ui, { wrapper: Wrapper, ...renderOptions });
};

