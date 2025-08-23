// Main composite hook
export { useLoginModalLogic } from './useLoginModalLogic';

// Individual hooks for specific functionality
export { useLoginModal } from './useLoginModal';
export { useEmailAuthentication } from './useEmailAuthentication';
export { useSocialAuthentication } from './useSocialAuthentication';
export { useWalletAuthentication } from './useWalletAuthentication';
export { useMfaAuthentication } from './useMfaAuthentication';

// Existing hooks
export { useDynamicWallet } from './useDynamicWallet';

// Types
export type { LoginModalState, LoginModalActions } from './useLoginModal';
