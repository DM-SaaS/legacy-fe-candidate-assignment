import { screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import { Authentication } from './authentication';

// Mock the useConnectWithOtp hook
const mockConnectWithEmail = jest.fn();
const mockVerifyOneTimePassword = jest.fn();

jest.mock('@dynamic-labs/sdk-react-core', () => ({
  useConnectWithOtp: () => ({
    connectWithEmail: mockConnectWithEmail,
    verifyOneTimePassword: mockVerifyOneTimePassword,
  }),
}));

describe('Authentication', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render the email form initially', () => {
    // Arrange & Act
    render(<Authentication />);

    // Assert
    expect(screen.getByText('Welcome')).toBeInTheDocument();
    expect(screen.getByText('Sign in to continue to your account')).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Continue with Email/i })).toBeInTheDocument();
    expect(screen.queryByLabelText('Verification code')).not.toBeInTheDocument();
  });

  it('should submit email form and show OTP form', async () => {
    // Arrange
    mockConnectWithEmail.mockResolvedValue(undefined);
    render(<Authentication />);

    // Act
    const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
    const form = emailInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    // Manually set up form elements for event.currentTarget.email to work
    Object.defineProperty(form, 'email', {
      value: emailInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(mockConnectWithEmail).toHaveBeenCalledWith('test@example.com');
      expect(mockConnectWithEmail).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(screen.getByText("We've sent a verification code to your email")).toBeInTheDocument();
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
      expect(screen.getByLabelText('Verification code')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Verify Code/i })).toBeInTheDocument();
      expect(screen.queryByLabelText('Email address')).not.toBeInTheDocument();
    });
  });

  it('should render OTP form after email is sent', async () => {
    // Arrange
    mockConnectWithEmail.mockResolvedValue(undefined);
    render(<Authentication />);

    // Act
    const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
    const form = emailInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(emailInput, { target: { value: 'user@test.com' } });
    
    // Manually set up form elements for event.currentTarget.email to work
    Object.defineProperty(form, 'email', {
      value: emailInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(form);

    // Assert
    await waitFor(() => {
      expect(screen.getByText("We've sent a verification code to your email")).toBeInTheDocument();
      expect(screen.getByText('user@test.com')).toBeInTheDocument();
      expect(screen.getByLabelText('Verification code')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Verify Code/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /← Back to email/i })).toBeInTheDocument();
    });
  });

  it('should submit OTP form and call verifyOneTimePassword', async () => {
    // Arrange
    mockConnectWithEmail.mockResolvedValue(undefined);
    mockVerifyOneTimePassword.mockResolvedValue(undefined);
    render(<Authentication />);

    // First submit email form
    const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
    const emailForm = emailInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    // Manually set up form elements for event.currentTarget.email to work
    Object.defineProperty(emailForm, 'email', {
      value: emailInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(emailForm);

    // Wait for OTP form to appear
    await waitFor(() => {
      expect(screen.getByLabelText('Verification code')).toBeInTheDocument();
    });

    // Act - Submit OTP form
    const otpInput = screen.getByLabelText('Verification code') as HTMLInputElement;
    const otpForm = otpInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(otpInput, { target: { value: '123456' } });
    
    // Manually set up form elements for event.currentTarget.otp to work
    Object.defineProperty(otpForm, 'otp', {
      value: otpInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(otpForm);

    // Assert
    await waitFor(() => {
      expect(mockVerifyOneTimePassword).toHaveBeenCalledWith('123456');
      expect(mockVerifyOneTimePassword).toHaveBeenCalledTimes(1);
    });
  });

  it('should return to email form when back button is clicked', async () => {
    // Arrange
    const user = userEvent.setup();
    mockConnectWithEmail.mockResolvedValue(undefined);
    render(<Authentication />);

    // Submit email form first
    const emailInput = screen.getByLabelText('Email address') as HTMLInputElement;
    const emailForm = emailInput.closest('form') as HTMLFormElement;
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    
    // Manually set up form elements for event.currentTarget.email to work
    Object.defineProperty(emailForm, 'email', {
      value: emailInput,
      writable: false,
      configurable: true,
    });
    
    fireEvent.submit(emailForm);

    // Wait for OTP form to appear
    await waitFor(() => {
      expect(screen.getByLabelText('Verification code')).toBeInTheDocument();
    });

    // Act - Click back button
    const backButton = screen.getByRole('button', { name: /← Back to email/i });
    await user.click(backButton);

    // Assert
    await waitFor(() => {
      expect(screen.getByLabelText('Email address')).toBeInTheDocument();
      expect(screen.getByText('Sign in to continue to your account')).toBeInTheDocument();
      expect(screen.queryByLabelText('Verification code')).not.toBeInTheDocument();
    });
  });
});

