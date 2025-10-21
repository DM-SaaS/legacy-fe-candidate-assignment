import type { DynamicOtpHook } from "../types/dynamicXyzType";

export const emailAuthService = {
  async sendOtp(authHook: DynamicOtpHook, email: string): Promise<void> {
    try {
      await authHook.connectWithEmail(email);
    } catch {
      throw new Error("Failed to send verification code. Please try again.");
    }
  },

  async verifyOtp(authHook: DynamicOtpHook, otp: string): Promise<void> {
    try {
      await authHook.verifyOneTimePassword(otp);
    } catch {
      throw new Error("Invalid verification code. Please try again.");
    }
  },
};
