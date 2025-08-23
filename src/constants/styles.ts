/**
 * Reusable style patterns and constants
 */

export const BACKGROUND_PATTERNS = {
  DOT_GRID: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)',
  DOT_GRID_LIGHT: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
  DIAGONAL_LINES: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)',
} as const;

export const GRADIENTS = {
  PRIMARY: 'bg-gradient-to-br from-gray-800 via-gray-900 to-black',
  SECONDARY: 'bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200',
  SUCCESS: 'bg-gradient-to-r from-green-400 to-green-600',
  ERROR: 'bg-gradient-to-r from-red-400 to-red-600',
  WARNING: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
} as const;

export const SHADOWS = {
  SM: 'shadow-sm',
  DEFAULT: 'shadow',
  MD: 'shadow-md', 
  LG: 'shadow-lg',
  XL: 'shadow-xl',
  INNER: 'shadow-inner',
  NONE: 'shadow-none',
} as const;

export const BORDER_RADIUS = {
  NONE: 'rounded-none',
  SM: 'rounded-sm',
  DEFAULT: 'rounded',
  MD: 'rounded-md',
  LG: 'rounded-lg',
  XL: 'rounded-xl',
  FULL: 'rounded-full',
} as const;

export const SPACING = {
  NONE: '0',
  XS: '0.25rem',
  SM: '0.5rem',
  DEFAULT: '1rem',
  MD: '1.5rem',
  LG: '2rem',
  XL: '3rem',
  XXL: '4rem',
} as const;

export const COMMON_STYLES = {
  CARD: 'bg-white rounded-xl shadow-lg border border-gray-200 p-6',
  BUTTON_PRIMARY: 'bg-indigo-500 text-white border-none py-3 px-6 rounded-lg text-base font-medium cursor-pointer transition-all duration-200 hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0',
  BUTTON_SECONDARY: 'bg-gray-100 text-gray-700 border border-gray-300 py-2 px-4 rounded-lg text-sm font-medium cursor-pointer transition-all duration-200 hover:bg-gray-200 hover:border-gray-400',
  INPUT: 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors',
  BACKDROP: 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50',
} as const;
