/**
 * UI Constants for consistent styling and behavior
 */

export const MESSAGE_LIMITS = {
  MAX_LENGTH: 10000,
  PREVIEW_LENGTH: 100,
} as const;

export const SPINNER_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
} as const;

export const ADDRESS_DISPLAY = {
  DEFAULT_START_LENGTH: 6,
  DEFAULT_END_LENGTH: 4,
  MOBILE_START_LENGTH: 4,
  MOBILE_END_LENGTH: 2,
} as const;

export const ANIMATION_DURATION = {
  FAST: '150ms',
  NORMAL: '200ms',
  SLOW: '300ms',
} as const;

export const BREAKPOINTS = {
  SM: '640px',
  MD: '768px',
  LG: '1024px',
  XL: '1280px',
} as const;

export const Z_INDEX = {
  DROPDOWN: 1000,
  MODAL: 1050,
  OVERLAY: 1040,
  TOOLTIP: 1030,
} as const;

export const TOAST_DURATION = {
  SUCCESS: 3000,
  ERROR: 5000,
  WARNING: 4000,
  INFO: 3000,
} as const;
