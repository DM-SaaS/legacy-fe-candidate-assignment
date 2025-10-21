import { describe, it, expect, vi, beforeEach } from "vitest";
import { mfaService } from "../services/mfaService";

describe("mfaService", () => {
  const mockHook = {
    addDevice: vi.fn(),
    authDevice: vi.fn(),
    completeAcknowledgement: vi.fn(),
    getUserDevices: vi.fn(),
    getRecoveryCodes: vi.fn(),
  } as any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns enabled when a verified device exists", async () => {
    mockHook.getUserDevices.mockResolvedValue([{ id: "1", verified: true }]);
    await expect(mfaService.isMfaEnabled(mockHook)).resolves.toBe(true);
  });

  it("returns false on error", async () => {
    mockHook.getUserDevices.mockRejectedValue(new Error("boom"));
    await expect(mfaService.isMfaEnabled(mockHook)).resolves.toBe(false);
  });

  it("startSetup returns uri, secret and qr", async () => {
    mockHook.addDevice.mockResolvedValue({ uri: "otpauth://x", secret: "S" });
    const setup = await mfaService.startSetup(mockHook);
    expect(setup.uri).toBe("otpauth://x");
    expect(setup.secret).toBe("S");
    expect(setup.qrCodeDataUrl).toContain("api.qrserver.com");
  });

  it("verifyAndEnable calls auth and acknowledgement", async () => {
    mockHook.authDevice.mockResolvedValue(true);
    mockHook.completeAcknowledgement.mockResolvedValue(undefined);
    await mfaService.verifyAndEnable(mockHook, "123456");
    expect(mockHook.authDevice).toHaveBeenCalledWith("123456");
    expect(mockHook.completeAcknowledgement).toHaveBeenCalled();
  });

  it("getBackupCodes returns codes", async () => {
    mockHook.getRecoveryCodes.mockResolvedValue(["A", "B"]);
    const codes = await mfaService.getBackupCodes(mockHook);
    expect(codes).toEqual(["A", "B"]);
  });

  it("getDevices returns array", async () => {
    mockHook.getUserDevices.mockResolvedValue([{ id: "1", verified: true }]);
    const devices = await mfaService.getDevices(mockHook);
    expect(devices.length).toBe(1);
  });
});
