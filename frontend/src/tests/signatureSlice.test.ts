import { describe, it, expect, vi, beforeEach } from "vitest";
import { configureStore } from "@reduxjs/toolkit";

import type { Wallet } from "@dynamic-labs/sdk-react-core";
import {
  signatureReducer,
  setCurrentMessage,
  clearStatus,
  signAndVerify,
  loadHistoryByAddress,
} from "../stores/slices/signatureSlice";

describe("signatureSlice", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  const makeStore = () =>
    configureStore({
      reducer: { signature: signatureReducer },
    });

  it("sets current message and clears status", () => {
    const store = makeStore();
    store.dispatch(setCurrentMessage("Hello"));
    let state = store.getState().signature;
    expect(state.currentMessage).toBe("Hello");
    store.dispatch(clearStatus());
    state = store.getState().signature;
    expect(state.success).toBe(false);
    expect(state.error).toBeNull();
  });

  it("signs, verifies, stores result, and persists by wallet address", async () => {
    const store = makeStore();
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ nonce: "abc" }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            isValid: true,
            signer: "0xabc",
            originalMessage: "Hello [nonce:abc]",
          }),
        })
    );
    const wallet = {
      address: "0xABC",
      signMessage: vi.fn().mockResolvedValue("0xsig"),
    } as unknown as Wallet;

    await store.dispatch(signAndVerify({ wallet, message: "Hello" }));
    const state = store.getState().signature;
    expect(state.success).toBe(true);
    expect(state.history.length).toBe(1);
    const key = `sig-history:${wallet.address.toLowerCase()}`;
    expect(JSON.parse(localStorage.getItem(key) || "[]").length).toBe(1);

    await store.dispatch(loadHistoryByAddress(wallet.address));
    const state2 = store.getState().signature;
    expect(state2.history.length).toBe(1);
  });
});
