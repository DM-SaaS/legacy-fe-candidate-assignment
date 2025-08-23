import toast from 'react-hot-toast';

/**
 * Copy text to clipboard with user feedback
 * @param text - The text to copy
 * @param type - Description of what is being copied (for user feedback)
 * @returns Promise that resolves when copy is complete
 */
export const copyToClipboard = async (text: string, type: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    toast.error('Failed to copy to clipboard');
    throw error;
  }
};

/**
 * Check if clipboard API is available
 * @returns boolean indicating if clipboard is supported
 */
export const isClipboardSupported = (): boolean => {
  return !!(navigator.clipboard && navigator.clipboard.writeText);
};

/**
 * Copy text to clipboard without user feedback (silent)
 * @param text - The text to copy
 * @returns Promise that resolves when copy is complete
 */
export const copyToClipboardSilent = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
