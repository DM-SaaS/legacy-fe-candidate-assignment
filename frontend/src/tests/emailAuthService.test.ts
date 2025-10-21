import { describe, it, expect, vi } from "vitest";
import { emailAuthService } from "../services/emailAuthService";

describe("emailAuthService", () => {
  it("sendOtp delegates to hook", async () => {
    const hook = {
      connectWithEmail: vi.fn().mockResolvedValue(undefined),
    } as any;
    await expect(
      emailAuthService.sendOtp(hook, "a@b.com")
    ).resolves.toBeUndefined();
    expect(hook.connectWithEmail).toHaveBeenCalledWith("a@b.com");
  });

  it("sendOtp throws on failure", async () => {
    const hook = {
      connectWithEmail: vi.fn().mockRejectedValue(new Error("x")),
    } as any;
    await expect(emailAuthService.sendOtp(hook, "a@b.com")).rejects.toThrow();
  });

  it("verifyOtp delegates to hook", async () => {
    const hook = {
      verifyOneTimePassword: vi.fn().mockResolvedValue(true),
    } as any;
    await expect(
      emailAuthService.verifyOtp(hook, "123456")
    ).resolves.toBeUndefined();
    expect(hook.verifyOneTimePassword).toHaveBeenCalledWith("123456");
  });

  it("verifyOtp throws on failure", async () => {
    const hook = {
      verifyOneTimePassword: vi.fn().mockRejectedValue(new Error("bad")),
    } as any;
    await expect(emailAuthService.verifyOtp(hook, "000000")).rejects.toThrow();
  });
});
