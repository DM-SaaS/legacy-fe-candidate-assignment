import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Wallet } from "@dynamic-labs/sdk-react-core";
import { signatureService } from "../../services/signatureService";
import type { SignAndVerifyResult } from "../../types/signatureType";

interface SignatureState {
  currentMessage: string;
  loading: boolean;
  error: string | null;
  success: boolean;
  lastResult: SignAndVerifyResult | null;
  history: SignAndVerifyResult[];
}

const initialState: SignatureState = {
  currentMessage: "",
  loading: false,
  error: null,
  success: false,
  lastResult: null,
  history: [],
};

export const signAndVerify = createAsyncThunk(
  "signature/signAndVerify",
  async (args: { wallet: Wallet; message: string }) => {
    const signed = await signatureService.signMessage(
      args.wallet,
      args.message
    );

    const verification = await signatureService.verifyWithBackend(
      signed.signedMessage,
      signed.signature
    );

    const result = { ...signed, ...verification } as SignAndVerifyResult;

    try {
      const address = args.wallet.address?.toLowerCase();

      if (address) {
        const key = `sig-history:${address}`;
        const existingRaw = localStorage.getItem(key);
        const existing: SignAndVerifyResult[] = existingRaw
          ? JSON.parse(existingRaw)
          : [];
        const updated = [result, ...existing];
        localStorage.setItem(key, JSON.stringify(updated));
      }
    } catch {
      console.error("Failed to sign message");
    }
    return { result, address: args.wallet.address || null };
  }
);

export const loadHistoryByAddress = createAsyncThunk(
  "signature/loadHistoryByAddress",
  async (address: string) => {
    try {
      const key = `sig-history:${address.toLowerCase()}`;
      const existingRaw = localStorage.getItem(key);
      const existing: SignAndVerifyResult[] = existingRaw
        ? JSON.parse(existingRaw)
        : [];
      return existing;
    } catch {
      return [] as SignAndVerifyResult[];
    }
  }
);

const signatureSlice = createSlice({
  name: "signature",
  initialState,
  reducers: {
    setCurrentMessage(state, action: PayloadAction<string>) {
      state.currentMessage = action.payload;
    },
    clearStatus(state) {
      state.error = null;
      state.success = false;
      state.lastResult = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signAndVerify.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(signAndVerify.fulfilled, (state, action) => {
        state.loading = false;
        const result = action.payload.result as SignAndVerifyResult;
        state.lastResult = result;
        state.success = result.isValid === true;
        state.error = result.error || null;
        state.currentMessage = "";
        state.history = [result, ...state.history];
      })
      .addCase(signAndVerify.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to sign message";
        state.success = false;
      })
      .addCase(loadHistoryByAddress.fulfilled, (state, action) => {
        state.history = action.payload;
      });
  },
});

export const { setCurrentMessage, clearStatus } = signatureSlice.actions;
export const signatureReducer = signatureSlice.reducer;
