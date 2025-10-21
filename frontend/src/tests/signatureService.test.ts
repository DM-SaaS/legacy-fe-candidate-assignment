import { describe, it, expect, vi, beforeEach } from "vitest";

import type { Wallet } from "@dynamic-labs/sdk-react-core";
import { signatureService } from "../services/signatureService";

describe("signatureService", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("signs message with nonce and returns signed object", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({ nonce: "abc-123" }),
      })
    );

    const wallet = {
      signMessage: vi.fn().mockResolvedValue("0xsig"),
    } as unknown as Wallet;
    const result = await signatureService.signMessage(wallet, "Hello");

    expect(wallet.signMessage).toHaveBeenCalled();
    expect(result.signedMessage).toContain("Hello");
    expect(result.signedMessage).toContain("[nonce:abc-123]");
    expect(result.signature).toBe("0xsig");
  });

  it("throws if message contains nonce pattern", async () => {
    const wallet = { signMessage: vi.fn() } as unknown as Wallet;
    await expect(
      signatureService.signMessage(wallet, "Hello [nonce:fake]")
    ).rejects.toThrow("[nonce:");
  });

  it("throws if wallet returns no signature", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce({ ok: true, json: async () => ({ nonce: "n" }) })
    );
    const wallet = {
      signMessage: vi.fn().mockResolvedValue(null),
    } as unknown as Wallet;
    await expect(signatureService.signMessage(wallet, "Hello")).rejects.toThrow(
      "no signature"
    );
  });

  it("verifies with backend success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          isValid: true,
          signer: "0xabc",
          originalMessage: "M",
        }),
      })
    );

    const result = await signatureService.verifyWithBackend("M", "0xsig");
    expect(result.isValid).toBe(true);
    expect(result.signer).toBe("0xabc");
  });

  it("verifies with backend returns error on !ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: "Invalid signature" }),
      })
    );

    const result = await signatureService.verifyWithBackend("M", "0xsig");
    expect(result.isValid).toBe(false);
    expect(result.error).toBe("Invalid signature");
  });
});
