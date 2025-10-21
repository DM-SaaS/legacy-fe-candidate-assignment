import { describe, it, expect, vi, beforeEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import {
  mfaReducer,
  loadMfaStatus,
  startMfaSetup,
  completeMfaSetup,
  loadMfaDevices,
  clearError,
} from "../stores/slices/mfaSlice";

describe("mfaSlice", () => {
  const mockHook = {
    addDevice: vi.fn(),
    authDevice: vi.fn(),
    completeAcknowledgement: vi.fn(),
    getUserDevices: vi.fn(),
    getRecoveryCodes: vi.fn(),
  } as any;

  const makeStore = () => configureStore({ reducer: { mfa: mfaReducer } });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads status", async () => {
    const store = makeStore();
    mockHook.getUserDevices.mockResolvedValue([{ verified: true }]);
    await store.dispatch(loadMfaStatus({ mfaHook: mockHook }));
    expect(store.getState().mfa.enabled).toBe(true);
  });

  it("starts setup and sets setup data", async () => {
    const store = makeStore();
    mockHook.addDevice.mockResolvedValue({ uri: "otpauth://x", secret: "S" });
    await store.dispatch(startMfaSetup({ mfaHook: mockHook }));
    expect(store.getState().mfa.setup?.secret).toBe("S");
  });

  it("completes setup and stores codes + devices", async () => {
    const store = makeStore();
    mockHook.authDevice.mockResolvedValue(true);
    mockHook.completeAcknowledgement.mockResolvedValue(undefined);
    mockHook.getRecoveryCodes.mockResolvedValue(["C1", "C2"]);
    mockHook.getUserDevices.mockResolvedValue([{ id: "1", verified: true }]);
    await store.dispatch(
      completeMfaSetup({ mfaHook: mockHook, otp: "123456" })
    );
    const state = store.getState().mfa;
    expect(state.enabled).toBe(true);
    expect(state.backupCodes?.length).toBe(2);
    expect(state.devices.length).toBe(1);
  });

  it("loads devices", async () => {
    const store = makeStore();
    mockHook.getUserDevices.mockResolvedValue([{ id: "1" }]);
    await store.dispatch(loadMfaDevices({ mfaHook: mockHook }));
    expect(store.getState().mfa.devices.length).toBe(1);
  });

  it("clears error", () => {
    const store = makeStore();
    store.dispatch({
      type: "mfa/loadStatus/rejected",
      error: { message: "x" },
    });
    store.dispatch(clearError());
    expect(store.getState().mfa.error).toBeNull();
  });
});
