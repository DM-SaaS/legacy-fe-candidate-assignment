import { useState, useCallback } from 'react';
import { copyToClipboard as copyToClipboardUtil } from '@/utils/clipboard';

/**
 * Hook for clipboard operations with loading state
 */
export const useClipboard = () => {
  const [isCopying, setIsCopying] = useState(false);

  const copyToClipboard = useCallback(async (text: string, type: string) => {
    setIsCopying(true);
    try {
      await copyToClipboardUtil(text, type);
    } finally {
      setIsCopying(false);
    }
  }, []);

  return { copyToClipboard, isCopying };
};
