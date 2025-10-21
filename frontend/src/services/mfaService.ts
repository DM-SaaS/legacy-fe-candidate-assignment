import type {
  DynamicMfaHook,
  MfaDevice,
  MfaSetupData,
} from "../types/dynamicXyzType";

export const mfaService = {
  async isMfaEnabled(mfaHook: DynamicMfaHook): Promise<boolean> {
    try {
      const devices = await mfaHook.getUserDevices();
      return Array.isArray(devices) && devices.some((d) => d.verified);
    } catch {
      return false;
    }
  },

  async verifyLogin(mfaHook: DynamicMfaHook, otp: string): Promise<void> {
    await mfaHook.authDevice(otp);
  },

  async startSetup(mfaHook: DynamicMfaHook): Promise<MfaSetupData> {
    const result = await mfaHook.addDevice();
    const { uri, secret } = result as { uri: string; secret: string };
    const qrCodeDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(
      uri
    )}`;
    return { uri, secret, qrCodeDataUrl };
  },

  async verifyAndEnable(mfaHook: DynamicMfaHook, otp: string): Promise<void> {
    await mfaHook.authDevice(otp);
    await mfaHook.completeAcknowledgement();
  },

  async getBackupCodes(mfaHook: DynamicMfaHook): Promise<string[]> {
    const codes = await mfaHook.getRecoveryCodes();
    return codes;
  },

  async getDevices(mfaHook: DynamicMfaHook): Promise<MfaDevice[]> {
    const devices = await mfaHook.getUserDevices();
    return devices as MfaDevice[];
  },
};
