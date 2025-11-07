import { screen, waitFor, fireEvent } from '@testing-library/react';
import { render } from '@testing-library/react';
import { toast } from 'sonner';
import { SignedMessages } from './signed-messages';
import { renderWithMockContext } from './test-utils';

// Mock the useDynamicContext hook
const mockSignMessage = jest.fn();
const mockPrimaryWallet = {
  address: '0x1234567890123456789012345678901234567890',
  signMessage: mockSignMessage,
};

let mockPrimaryWalletValue: typeof mockPrimaryWallet | null = mockPrimaryWallet;

jest.mock('@dynamic-labs/sdk-react-core', () => ({
  useDynamicContext: () => ({
    primaryWallet: mockPrimaryWalletValue,
  }),
}));

// Mock sonner toast
jest.mock('sonner', () => ({
  toast: {
    promise: jest.fn((promise) => promise),
  },
}));

// Mock fetch globally
global.fetch = jest.fn();

describe('SignedMessages', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPrimaryWalletValue = mockPrimaryWallet;
    mockSignMessage.mockResolvedValue('mock-signature');
    (global.fetch as jest.Mock).mockResolvedValue({
      json: () => Promise.resolve({ isValid: true }),
    } as Response);
    // Clear localStorage between tests
    localStorage.clear();
  });

  it('should render the component with initial state', () => {
    // Arrange & Act
    renderWithMockContext(<SignedMessages />, null);

    // Assert
    expect(screen.getByText('Message Signer & Verifier')).toBeInTheDocument();
    expect(screen.getByText('Sign messages with your wallet and verify their authenticity')).toBeInTheDocument();
    expect(screen.getByText('Sign a Message')).toBeInTheDocument();
    expect(screen.getByLabelText('Message')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Sign Message/i })).toBeInTheDocument();
    expect(screen.getByText('Signed Messages')).toBeInTheDocument();
  });

  it('should display wallet address when primaryWallet is available', () => {
    // Arrange & Act
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Assert
    expect(screen.getByText('Connected Wallet')).toBeInTheDocument();
    expect(screen.getByText('0x1234567890123456789012345678901234567890')).toBeInTheDocument();
  });

  it('should display "Not connected" when primaryWallet is not available', () => {
    // Arrange
    mockPrimaryWalletValue = null;
    
    // Act
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: null });

    // Assert
    expect(screen.getByText('Connected Wallet')).toBeInTheDocument();
    expect(screen.getByText('Not connected')).toBeInTheDocument();
  });

  it('should disable submit button when primaryWallet is not available', () => {
    // Arrange
    mockPrimaryWalletValue = null;
    
    // Act
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: null });

    // Assert
    const submitButton = screen.getByRole('button', { name: /Sign Message/i });
    expect(submitButton).toBeDisabled();
  });

  it('should enable submit button when primaryWallet is available', () => {
    // Arrange & Act
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Assert
    const submitButton = screen.getByRole('button', { name: /Sign Message/i });
    expect(submitButton).not.toBeDisabled();
  });

  it('should display empty state when no signed messages exist', () => {
    // Arrange & Act
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Assert
    expect(screen.getByText('No signed messages yet')).toBeInTheDocument();
    expect(screen.getByText('Sign a message above to get started')).toBeInTheDocument();
  });

  it('should submit message form and add signed message', async () => {
    // Arrange
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Act
    const messageInput = screen.getByLabelText('Message') as HTMLInputElement;
    const form = messageInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(messageInput, { target: { value: 'Test message' } });
    
    // Manually set up form elements for event.target.message.value to work
    Object.defineProperty(form, 'message', {
      value: messageInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(mockSignMessage).toHaveBeenCalledWith('Test message');
      expect(mockSignMessage).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/verify-signature'),
        expect.objectContaining({
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'Test message',
            signature: 'mock-signature',
          }),
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText('Test message')).toBeInTheDocument();
      expect(screen.getByText('mock-signature')).toBeInTheDocument();
    });
  });

  it('should display signed messages count', async () => {
    // Arrange
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Act - Submit first message
    let messageInput = screen.getByLabelText('Message') as HTMLInputElement;
    let form = messageInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(messageInput, { target: { value: 'First message' } });
    Object.defineProperty(form, 'message', {
      value: messageInput,
      writable: false,
      configurable: true,
    });
    fireEvent.submit(form);

    await waitFor(() => {
      expect(screen.getByText('First message')).toBeInTheDocument();
    });

    // Act - Submit second message
    messageInput = screen.getByLabelText('Message') as HTMLInputElement;
    form = messageInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(messageInput, { target: { value: 'Second message' } });
    Object.defineProperty(form, 'message', {
      value: messageInput,
      writable: false,
      configurable: true,
    });
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(screen.getByText('2 messages')).toBeInTheDocument();
      expect(screen.getByText('First message')).toBeInTheDocument();
      expect(screen.getByText('Second message')).toBeInTheDocument();
    });
  });

  it('should reset form after successful submission', async () => {
    // Arrange
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Act
    const messageInput = screen.getByLabelText('Message') as HTMLInputElement;
    const form = messageInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(messageInput, { target: { value: 'Test message' } });
    Object.defineProperty(form, 'message', {
      value: messageInput,
      writable: false,
      configurable: true,
    });
    
    // Mock form.reset
    const mockReset = jest.fn();
    form.reset = mockReset;
    
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(mockReset).toHaveBeenCalled();
    });
  });

  it('should call toast.promise with the form submission', async () => {
    // Arrange
    renderWithMockContext(<SignedMessages />, null, { primaryWallet: mockPrimaryWallet });

    // Act
    const messageInput = screen.getByLabelText('Message') as HTMLInputElement;
    const form = messageInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(messageInput, { target: { value: 'Test message' } });
    Object.defineProperty(form, 'message', {
      value: messageInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(toast.promise).toHaveBeenCalled();
    });
  });
});

