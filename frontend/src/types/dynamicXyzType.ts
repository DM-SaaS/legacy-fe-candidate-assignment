import type { useMfa, useConnectWithOtp } from "@dynamic-labs/sdk-react-core";

export type DynamicMfaHook = ReturnType<typeof useMfa>;
export type DynamicOtpHook = ReturnType<typeof useConnectWithOtp>;

export interface MfaDevice {
  id?: string;
  type: string;
  createdAt?: string;
  verified?: boolean;
}

export interface MfaSetupData {
  uri: string;
  secret: string;
  qrCodeDataUrl?: string;
}
