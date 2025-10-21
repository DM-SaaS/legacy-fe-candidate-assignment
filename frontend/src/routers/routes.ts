export const ROUTES = {
  LOGIN_ROOT: "/login" as const,
  LOGIN_SIGN_IN: "/login/sign-in" as const,
  LOGIN_OTP: "/login/otp" as const,
  PORTAL_ROOT: "/portal" as const,
  PORTAL_SIGNATURE: "/portal/signature" as const,
  PORTAL_HISTORY: "/portal/history" as const,
  PORTAL_SETTINGS: "/portal/settings" as const,
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
