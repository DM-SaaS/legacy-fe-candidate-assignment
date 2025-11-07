import { Container } from 'typedi';
import { Request, Response } from 'express';
import { VerifySignatureController } from './verify-signature.controller';
import { VerifySignatureService } from './verify-signature.service';

describe('VerifySignatureController', () => {
  let controller: VerifySignatureController;
  let verifySignatureService: VerifySignatureService;
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    Container.reset();

    // Mock the VerifySignatureService
    verifySignatureService = Container.get(VerifySignatureService);
    verifySignatureService.verifySignature = jest.fn();;

    // Set the mock service in the container
    Container.set(VerifySignatureService, verifySignatureService);

    // Create controller instance (it will use the mocked service from Container)
    controller = Container.get(VerifySignatureController);

    // Mock Express Request and Response
    mockRequest = {
      body: {},
    };

    mockResponse = {
      json: jest.fn().mockReturnThis(),
    } as unknown as Response;
  });

  it('should call verifySignatureService with message and signature from request body', () => {
    // Arrange
    const message = 'Test message';
    const signature = '0x1234567890abcdef';
    const expectedResult = {
      isValid: true,
      signer: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      originalMessage: message,
    };

    mockRequest.body = { message, signature };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(verifySignatureService.verifySignature).toHaveBeenCalledWith(message, signature);
    expect(verifySignatureService.verifySignature).toHaveBeenCalledTimes(1);
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
    expect(mockResponse.json).toHaveBeenCalledTimes(1);
  });

  it('should return the result from verifySignatureService as JSON', () => {
    // Arrange
    const message = 'Hello, World!';
    const signature = '0xabcdef1234567890';
    const expectedResult = {
      isValid: false,
      signer: '',
      originalMessage: message,
    };

    mockRequest.body = { message, signature };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
  });

  it('should handle valid signature verification result', () => {
    // Arrange
    const message = 'Valid message';
    const signature = '0xvalidSignature123';
    const expectedResult = {
      isValid: true,
      signer: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      originalMessage: message,
    };

    mockRequest.body = { message, signature };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(verifySignatureService.verifySignature).toHaveBeenCalledWith(message, signature);
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
  });

  it('should handle invalid signature verification result', () => {
    // Arrange
    const message = 'Invalid message';
    const signature = '0xinvalidSignature456';
    const expectedResult = {
      isValid: false,
      signer: '',
      originalMessage: message,
    };

    mockRequest.body = { message, signature };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(verifySignatureService.verifySignature).toHaveBeenCalledWith(message, signature);
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
  });

  it('should handle empty message and signature', () => {
    // Arrange
    const message = '';
    const signature = '';
    const expectedResult = {
      isValid: false,
      signer: '',
      originalMessage: message,
    };

    mockRequest.body = { message, signature };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(verifySignatureService.verifySignature).toHaveBeenCalledWith(message, signature);
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
  });

  it('should handle missing message or signature in request body', () => {
    // Arrange
    mockRequest.body = { message: 'Test message' }; // Missing signature
    const expectedResult = {
      isValid: false,
      signer: '',
      originalMessage: 'Test message',
    };
    verifySignatureService.verifySignature = jest.fn().mockReturnValue(expectedResult);

    // Act
    controller.verifySignature(mockRequest as Request, mockResponse as Response);

    // Assert
    expect(verifySignatureService.verifySignature).toHaveBeenCalledWith('Test message', undefined);
    expect(mockResponse.json).toHaveBeenCalledWith(expectedResult);
  });
});

