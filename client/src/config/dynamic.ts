export const dynamicSettings = {
  environmentId: import.meta.env.VITE_DYNAMIC_ENV_ID || 'MISSING_ENV_ID',
  appName: 'Message Signer',
  initialAuthenticationMode: 'connect-only' as const,
  shadowDOMEnabled: false,
};
