/**
 * Format a wallet address for display (6...4 format)
 * @param address - The full wallet address
 * @param startLength - Number of characters to show at start (default: 6)
 * @param endLength - Number of characters to show at end (default: 4)
 * @returns Formatted address string
 */
export const formatAddress = (
  address: string, 
  startLength: number = 6, 
  endLength: number = 4
): string => {
  if (!address || address.length <= startLength + endLength) {
    return address;
  }
  
  return `${address.slice(0, startLength)}...${address.slice(-endLength)}`;
};

/**
 * Validate if a string looks like a valid Ethereum address
 * @param address - The address to validate
 * @returns boolean indicating if it looks like a valid address
 */
export const isValidAddress = (address: string): boolean => {
  if (!address) return false;
  
  // Basic Ethereum address validation (0x + 40 hex characters)
  const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
  return ethAddressRegex.test(address);
};

/**
 * Get a shorter display version of address for mobile
 * @param address - The full wallet address
 * @returns Very short formatted address (4...2 format)
 */
export const formatAddressMobile = (address: string): string => {
  return formatAddress(address, 4, 2);
};

/**
 * Get address with custom separator
 * @param address - The full wallet address
 * @param separator - Custom separator (default: '...')
 * @returns Formatted address with custom separator
 */
export const formatAddressWithSeparator = (
  address: string, 
  separator: string = '...'
): string => {
  if (!address || address.length <= 10) {
    return address;
  }
  
  return `${address.slice(0, 6)}${separator}${address.slice(-4)}`;
};
