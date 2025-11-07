import { Container } from 'typedi';
import { VerifySignatureService } from './verify-signature.service';
import { Wallet } from 'ethers';

describe('VerifySignatureService', () => {
  let service: VerifySignatureService;
  let wallet: ReturnType<typeof Wallet.createRandom>;
  const originalConsoleError = console.error;

  beforeEach(() => {
    Container.reset();
    service = Container.get(VerifySignatureService);
    // Create a new wallet for each test
    wallet = Wallet.createRandom();
    console.error = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
  });


  it('should verify a valid signature successfully', async () => {
    // Arrange
    const message = 'Test message';
    const signature = await wallet.signMessage(message);

    // Act
    const result = service.verifySignature(message, signature);

    // Assert
    expect(result.isValid).toBe(true);
    expect(result.signer.toLowerCase()).toBe(wallet.address.toLowerCase());
    expect(result.originalMessage).toBe(message);
  });

  it('should verify signature from a different wallet correctly', async() => {
    // Arrange
    const message = 'Test message';
    const differentWallet = Wallet.createRandom();
    const signature = await differentWallet.signMessage(message);

    // Act
    const result = service.verifySignature(message, signature);

    // Assert
    // The service should verify correctly - it checks if verifiedSigner matches recoveredSigner
    // Both should match if the signature is valid for the message
    expect(result.isValid).toBe(true);
    expect(result.signer.toLowerCase()).toBe(differentWallet.address.toLowerCase());
    expect(result.originalMessage).toBe(message);
  });

  it('should return invalid when signature is malformed', () => {
    // Arrange
    const message = 'Test message';
    const invalidSignature = '0xinvalid';

    // Act
    const result = service.verifySignature(message, invalidSignature);

    // Assert
    expect(result.isValid).toBe(false);
    expect(result.signer).toBe('');
    expect(result.originalMessage).toBe(message);
    expect(console.error).toHaveBeenCalled();
  });

  it('should return invalid when signature is empty', () => {
    // Arrange
    const message = 'Test message';
    const emptySignature = '';

    // Act
    const result = service.verifySignature(message, emptySignature);

    // Assert
    expect(result.isValid).toBe(false);
    expect(result.signer).toBe('');
    expect(result.originalMessage).toBe(message);
    expect(console.error).toHaveBeenCalled();
  });

  it('should handle messages with special characters', async () => {
    // Arrange
    const message = 'Hello, World! 🌍\nTest message with\nmultiple lines';
    const signature = await wallet.signMessage(message);

    // Act
    const result = service.verifySignature(message, signature);

    // Assert
    expect(result.isValid).toBe(true);
    expect(result.signer.toLowerCase()).toBe(wallet.address.toLowerCase());
    expect(result.originalMessage).toBe(message);
  });

  it('should handle empty messages', async () => {
    // Arrange
    const message = '';
    const signature = await wallet.signMessage(message);

    // Act
    const result = service.verifySignature(message, signature);

    // Assert
    expect(result.isValid).toBe(true);
    expect(result.signer.toLowerCase()).toBe(wallet.address.toLowerCase());
    expect(result.originalMessage).toBe(message);
  });

  it('should always return the original message in the response', async () => {
    // Arrange
    const message = 'Custom message content';
    const signature = await wallet.signMessage(message);

    // Act
    const result = service.verifySignature(message, signature);

    // Assert
    expect(result.originalMessage).toBe(message);
  });
});

