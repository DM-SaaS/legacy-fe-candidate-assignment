import { MESSAGE_LIMITS } from '../constants/ui';

/**
 * Validate message content for signing
 * @param message - The message to validate
 * @returns Object with validation result and error message if invalid
 */
export const validateMessage = (message: string): { 
  isValid: boolean; 
  error?: string 
} => {
  const trimmedMessage = message.trim();
  
  if (!trimmedMessage) {
    return { isValid: false, error: 'Please enter a message to sign' };
  }
  
  if (trimmedMessage.length > MESSAGE_LIMITS.MAX_LENGTH) {
    return { 
      isValid: false, 
      error: `Message too long. Maximum ${MESSAGE_LIMITS.MAX_LENGTH.toLocaleString()} characters allowed.`
    };
  }
  
  return { isValid: true };
};

/**
 * Check if message exceeds length limit
 * @param message - The message to check
 * @returns boolean indicating if message is too long
 */
export const isMessageTooLong = (message: string): boolean => {
  return message.length > MESSAGE_LIMITS.MAX_LENGTH;
};

/**
 * Get remaining character count for message
 * @param message - The current message
 * @returns Number of characters remaining
 */
export const getRemainingCharacters = (message: string): number => {
  return Math.max(0, MESSAGE_LIMITS.MAX_LENGTH - message.length);
};

/**
 * Validate email format
 * @param email - Email to validate
 * @returns boolean indicating if email is valid
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitize message content (remove potentially harmful characters)
 * @param message - Message to sanitize
 * @returns Sanitized message
 */
export const sanitizeMessage = (message: string): string => {
  // Remove null bytes and other potentially harmful characters
  return message.replace(/\0/g, '').trim();
};
