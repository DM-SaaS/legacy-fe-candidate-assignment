import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSocialAuthentication } from '@/hooks/useSocialAuthentication';
import { ProviderEnum } from '@dynamic-labs/types';

// Mock Dynamic Labs SDK
const mockSignInWithSocialAccount = vi.fn();

vi.mock('@dynamic-labs/sdk-react-core', () => ({
  useSocialAccounts: vi.fn(() => ({
    signInWithSocialAccount: mockSignInWithSocialAccount,
    isProcessing: false,
    error: null,
  })),
}));

describe('useSocialAuthentication Hook', () => {
  const mockOnSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockSignInWithSocialAccount.mockResolvedValue(undefined);
  });

  describe('successful authentication', () => {
    it('should handle Google authentication successfully', async () => {

      const { result } = renderHook(() => 
        useSocialAuthentication({ onSuccess: mockOnSuccess })
      );


      await act(async () => {
        await result.current.handleSocialSignIn(ProviderEnum.Google);
      });


      expect(mockSignInWithSocialAccount).toHaveBeenCalledWith(ProviderEnum.Google);
      expect(mockOnSuccess).toHaveBeenCalled();
    });

    it('should handle Facebook authentication successfully', async () => {

      const { result } = renderHook(() => 
        useSocialAuthentication({ onSuccess: mockOnSuccess })
      );


      await act(async () => {
        await result.current.handleSocialSignIn(ProviderEnum.Facebook);
      });


      expect(mockSignInWithSocialAccount).toHaveBeenCalledWith(ProviderEnum.Facebook);
      expect(mockOnSuccess).toHaveBeenCalled();
    });
  });

  describe('error handling', () => {
    it('should handle authentication errors gracefully', async () => {

      const authError = new Error('Authentication failed');
      mockSignInWithSocialAccount.mockRejectedValue(authError);

      const { result } = renderHook(() => 
        useSocialAuthentication({ onSuccess: mockOnSuccess })
      );

      await result.current.handleSocialSignIn(ProviderEnum.Google);
      
      expect(mockOnSuccess).not.toHaveBeenCalled();
    });
  });

  describe('state management', () => {
    it('should provide social processing state', () => {
      const { result } = renderHook(() => 
        useSocialAuthentication({ onSuccess: mockOnSuccess })
      );


      expect(result.current.socialProcessing).toBe(false);
    });
  });
});