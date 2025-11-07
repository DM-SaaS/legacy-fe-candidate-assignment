import { screen } from '@testing-library/react';
import { useContext } from 'react';
import { AppRouter } from './app-router';
import { renderWithMockContext, MockDynamicContext } from './test-utils';

// Mock the child components to avoid rendering their full implementation
jest.mock('./authentication', () => ({
  Authentication: () => <div data-testid="authentication-component">Authentication</div>,
}));

jest.mock('./signed-messages', () => ({
  SignedMessages: () => <div data-testid="signed-messages-component">SignedMessages</div>,
}));

// Mock the useDynamicContext hook to use our mock context
jest.mock('@dynamic-labs/sdk-react-core', () => ({
  useDynamicContext: () => {
    const context = useContext(MockDynamicContext);
    return context || { user: null, primaryWallet: null };
  },
  useConnectWithOtp: () => ({
    connectWithEmail: jest.fn(),
    verifyOneTimePassword: jest.fn(),
  }),
}));

describe('AppRouter', () => {
  it('should render the authentication screen when user is not authenticated', () => {
    // Arrange & Act
    renderWithMockContext(<AppRouter />, null);

    // Assert
    expect(screen.getByTestId('authentication-component')).toBeInTheDocument();
    expect(screen.queryByTestId('signed-messages-component')).not.toBeInTheDocument();
  });

  it('should render SignedMessages component when user is authenticated', () => {
    // Arrange
    const mockUser = {
      id: 'user-123',
      email: 'test@example.com',
    };

    // Act
    renderWithMockContext(<AppRouter />, mockUser);

    // Assert
    expect(screen.getByTestId('signed-messages-component')).toBeInTheDocument();
    expect(screen.queryByTestId('authentication-component')).not.toBeInTheDocument();
  });
});

