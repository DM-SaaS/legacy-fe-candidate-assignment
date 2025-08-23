import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useDynamicWallet } from '@/hooks/useDynamicWallet';
import { setMockAuthenticated, resetDynamicMocks, mockWallet } from '@/test/mocks/dynamicLabs';

// Mock Dynamic Labs SDK
vi.mock('@dynamic-labs/sdk-react-core');

describe('useDynamicWallet Hook', () => {
  // Create proper localStorage mock with spies
  const mockStorage = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  };

  beforeEach(() => {
    resetDynamicMocks();
    vi.clearAllMocks();
    
    // Reset localStorage mock
    mockStorage.getItem.mockReturnValue(null);
    mockStorage.setItem.mockImplementation(() => {});
    mockStorage.removeItem.mockImplementation(() => {});
    mockStorage.clear.mockImplementation(() => {});
    
    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
      value: mockStorage,
      writable: true,
    });
  });

  describe('wallet connection state', () => {
    it('should return correct authentication status when authenticated', () => {

      setMockAuthenticated(true);


      const { result } = renderHook(() => useDynamicWallet());


      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.isConnected).toBe(true);
      expect(result.current.address).toBe('0x1234567890123456789012345678901234567890');
    });

    it('should return correct authentication status when not authenticated', () => {

      setMockAuthenticated(false);


      const { result } = renderHook(() => useDynamicWallet());


      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.isConnected).toBe(false);
      expect(result.current.address).toBeUndefined();
    });

    it('should format wallet address correctly', () => {

      setMockAuthenticated(true);


      const { result } = renderHook(() => useDynamicWallet());


      expect(result.current.formattedAddress).toBe('0x1234...7890');
    });

    it('should return empty formatted address when no address', () => {

      setMockAuthenticated(false);


      const { result } = renderHook(() => useDynamicWallet());


      expect(result.current.formattedAddress).toBe('');
    });
  });

  describe('message signing', () => {
    it('should sign message successfully', async () => {

      setMockAuthenticated(true);
      const testMessage = 'Test message for signing';


      const { result } = renderHook(() => useDynamicWallet());
      let signResult: any;
      
      await act(async () => {
        signResult = await result.current.signMessage(testMessage);
      });


      expect(mockWallet.signMessage).toHaveBeenCalledWith(testMessage);
      expect(signResult).toEqual({
        signature: '0x' + 'a'.repeat(130),
        messageId: expect.any(String),
      });
    });

    it('should handle signing state correctly', async () => {

      setMockAuthenticated(true);
      const testMessage = 'Test message';


      const { result } = renderHook(() => useDynamicWallet());
      
      // Initially not signing
      expect(result.current.isSigningMessage).toBe(false);
      
      // Start signing
      act(() => {
        result.current.signMessage(testMessage);
      });

      expect(result.current.isSigningMessage).toBe(true);

      // Wait for completion
      await waitFor(() => {
        expect(result.current.isSigningMessage).toBe(false);
      });
    });

    it('should throw error when wallet not connected', async () => {

      setMockAuthenticated(false);
      const testMessage = 'Test message';


      const { result } = renderHook(() => useDynamicWallet());


      await expect(result.current.signMessage(testMessage)).rejects.toThrow(
        'Wallet not connected or message is empty'
      );
    });

    it('should throw error when message is empty', async () => {

      setMockAuthenticated(true);


      const { result } = renderHook(() => useDynamicWallet());


      await expect(result.current.signMessage('')).rejects.toThrow(
        'Wallet not connected or message is empty'
      );
      await expect(result.current.signMessage('   ')).rejects.toThrow(
        'Wallet not connected or message is empty'
      );
    });
  });

  describe('message history management', () => {
    it('should save signed messages to localStorage', async () => {

      setMockAuthenticated(true);
      const testMessage = 'Test message';


      const { result } = renderHook(() => useDynamicWallet());
      
      await act(async () => {
        await result.current.signMessage(testMessage);
      });


      expect(mockStorage.setItem).toHaveBeenCalledWith(
        'signedMessages_0x1234567890123456789012345678901234567890',
        expect.stringContaining(testMessage)
      );
    });

    it('should load messages from localStorage on wallet change', () => {

      const storedMessages = JSON.stringify([
        {
          id: 'test-id',
          message: 'Stored message',
          signature: '0xtest',
          timestamp: Date.now(),
          signer: '0x1234567890123456789012345678901234567890',
        },
      ]);
      
      mockStorage.getItem.mockReturnValue(storedMessages);
      setMockAuthenticated(true);


      const { result } = renderHook(() => useDynamicWallet());


      expect(mockStorage.getItem).toHaveBeenCalledWith(
        'signedMessages_0x1234567890123456789012345678901234567890'
      );
      expect(result.current.signedMessages).toHaveLength(1);
      expect(result.current.signedMessages[0].message).toBe('Stored message');
    });

    it('should update message verification status', async () => {

      setMockAuthenticated(true);
      const { result } = renderHook(() => useDynamicWallet());
      
      // Add a message first
      await act(async () => {
        await result.current.signMessage('Test message');
      });

      await waitFor(() => {
        expect(result.current.signedMessages).toHaveLength(1);
      });


      act(() => {
        const messageId = result.current.signedMessages[0]?.id;
        if (messageId) {
          result.current.updateMessageVerification(messageId, true, '0xverifier');
        }
      });


      await waitFor(() => {
        const updatedMessage = result.current.signedMessages.find(
          msg => msg.isValid === true && msg.signer === '0xverifier'
        );
        expect(updatedMessage).toBeDefined();
      });
    });

    it('should clear message history', () => {

      setMockAuthenticated(true);
      const { result } = renderHook(() => useDynamicWallet());


      act(() => {
        result.current.clearHistory();
      });


      expect(result.current.signedMessages).toHaveLength(0);
      expect(mockStorage.removeItem).toHaveBeenCalledWith(
        'signedMessages_0x1234567890123456789012345678901234567890'
      );
    });

    it('should handle localStorage errors gracefully', () => {

      mockStorage.getItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });
      
      const { result } = renderHook(() => {
        setMockAuthenticated(true);
        return useDynamicWallet();
      });
      
      // Should not throw and should provide default state
      expect(result.current.signedMessages).toEqual([]);
    });
  });

  describe('edge cases', () => {
    it('should handle wallet disconnection during signing', async () => {

      setMockAuthenticated(true);
      mockWallet.signMessage.mockRejectedValue(new Error('Wallet disconnected'));


      const { result } = renderHook(() => useDynamicWallet());


      await expect(result.current.signMessage('test')).rejects.toThrow('Wallet disconnected');
      expect(result.current.isSigningMessage).toBe(false);
    });

    it('should handle null signature response', async () => {

      setMockAuthenticated(true);
      mockWallet.signMessage.mockResolvedValue(null);


      const { result } = renderHook(() => useDynamicWallet());


      await expect(result.current.signMessage('test')).rejects.toThrow('Failed to sign message');
    });
  });
});
