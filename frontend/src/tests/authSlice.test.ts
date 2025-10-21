import { describe, it, expect, vi, beforeEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import {
  authReducer,
  setEmail,
  reset,
  setAuthenticated,
  sendOtp,
  verifyEmailOtp,
} from "../stores/slices/authSlice";

describe("authSlice", () => {
  const makeStore = () => configureStore({ reducer: { auth: authReducer } });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sets and resets email", () => {
    const store = makeStore();
    store.dispatch(setEmail("test@x.com"));
    expect(store.getState().auth.email).toBe("test@x.com");
    store.dispatch(reset());
    expect(store.getState().auth.email).toBe("");
  });

  it("updates authenticated", () => {
    const store = makeStore();
    store.dispatch(setAuthenticated(true));
    expect(store.getState().auth.authenticated).toBe(true);
  });

  it("sendOtp success and failure", async () => {
    const store = makeStore();
    const hook = {
      connectWithEmail: vi.fn().mockResolvedValue(undefined),
    } as any;
    const res = await store.dispatch(
      sendOtp({ email: "a@b.com", connectWithEmail: hook.connectWithEmail })
    );
    expect(sendOtp.fulfilled.match(res)).toBe(true);

    const store2 = makeStore();
    const badHook = {
      connectWithEmail: vi.fn().mockRejectedValue(new Error("x")),
    } as any;
    const res2 = await store2.dispatch(
      sendOtp({ email: "a@b.com", connectWithEmail: badHook.connectWithEmail })
    );
    expect(sendOtp.rejected.match(res2)).toBe(true);
    expect(store2.getState().auth.error).toBeTruthy();
  });

  it("verifyEmailOtp success and failure", async () => {
    const store = makeStore();
    const hook = {
      verifyOneTimePassword: vi.fn().mockResolvedValue(true),
    } as any;
    const res = await store.dispatch(
      verifyEmailOtp({
        otp: "123456",
        verifyOneTimePassword: hook.verifyOneTimePassword,
      })
    );
    expect(verifyEmailOtp.fulfilled.match(res)).toBe(true);
    expect(store.getState().auth.authenticated).toBe(true);

    const store2 = makeStore();
    const badHook = {
      verifyOneTimePassword: vi.fn().mockRejectedValue(new Error("bad")),
    } as any;
    const res2 = await store2.dispatch(
      verifyEmailOtp({
        otp: "000000",
        verifyOneTimePassword: badHook.verifyOneTimePassword,
      })
    );
    expect(verifyEmailOtp.rejected.match(res2)).toBe(true);
    expect(store2.getState().auth.error).toBeTruthy();
  });
});
