import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { VerificationStatus } from '@/types';
import { createElement } from 'react';

/**
 * Get status icon component based on verification status
 * @param isValid - Verification status (undefined = pending)
 * @returns Lucide icon component
 */
export const getStatusIcon = (isValid?: boolean) => {
  if (isValid === undefined) {
    return Clock;
  }
  return isValid ? CheckCircle : XCircle;
};

/**
 * Get status icon with styling as JSX element
 * @param isValid - Verification status (undefined = pending)
 * @returns JSX element with styled icon
 */
export const getStyledStatusIcon = (isValid?: boolean) => {
  const IconComponent = getStatusIcon(isValid);
  const colorClass = getStatusIconColor(isValid);
  
  return createElement(IconComponent, { className: `h-4 w-4 ${colorClass}` });
};

/**
 * Get status text description
 * @param isValid - Verification status (undefined = pending)
 * @returns Human-readable status text
 */
export const getStatusText = (isValid?: boolean): string => {
  if (isValid === undefined) {
    return 'Pending verification';
  }
  return isValid ? 'Valid signature' : 'Invalid signature';
};

/**
 * Get status color classes for styling
 * @param isValid - Verification status (undefined = pending)
 * @returns CSS classes for status styling
 */
export const getStatusColor = (isValid?: boolean): string => {
  if (isValid === undefined) {
    return 'text-yellow-600 bg-yellow-50';
  }
  return isValid ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50';
};

/**
 * Get icon color class only
 * @param isValid - Verification status (undefined = pending)
 * @returns CSS color class for icon
 */
export const getStatusIconColor = (isValid?: boolean): string => {
  if (isValid === undefined) {
    return 'text-yellow-500';
  }
  return isValid ? 'text-green-500' : 'text-red-500';
};

/**
 * Get verification status enum from boolean
 * @param isValid - Verification status (undefined = pending)
 * @returns VerificationStatus enum value
 */
export const getVerificationStatus = (isValid?: boolean): VerificationStatus => {
  if (isValid === undefined) {
    return VerificationStatus.PENDING;
  }
  return isValid ? VerificationStatus.VALID : VerificationStatus.INVALID;
};

/**
 * Get status badge classes
 * @param isValid - Verification status (undefined = pending)
 * @returns CSS classes for status badge
 */
export const getStatusBadgeClasses = (isValid?: boolean): string => {
  const baseClasses = 'px-2 py-1 rounded-full text-xs font-medium';
  const statusClasses = getStatusColor(isValid);
  return `${baseClasses} ${statusClasses}`;
};
