import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { emailAuthService } from "../../services/emailAuthService";

interface AuthState {
  email: string;
  loading: boolean;
  error: string | null;
  authenticated: boolean;
}

const initialState: AuthState = {
  email: "",
  loading: false,
  error: null,
  authenticated: false,
};

export const sendOtp = createAsyncThunk(
  "auth/sendOtp",
  async (args: {
    email: string;
    connectWithEmail: (email: string) => Promise<void>;
  }) => {
    await emailAuthService.sendOtp(
      { connectWithEmail: args.connectWithEmail } as any,
      args.email
    );
    return args.email;
  }
);

export const verifyEmailOtp = createAsyncThunk(
  "auth/verifyEmailOtp",
  async (args: {
    otp: string;
    verifyOneTimePassword: (otp: string) => Promise<unknown>;
  }) => {
    await emailAuthService.verifyOtp(
      { verifyOneTimePassword: args.verifyOneTimePassword } as any,
      args.otp
    );
    return true;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setEmail(state, action: PayloadAction<string>) {
      state.email = action.payload;
    },
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.authenticated = action.payload;
    },
    reset(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.email = action.payload;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to send code";
      })
      .addCase(verifyEmailOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyEmailOtp.fulfilled, (state) => {
        state.loading = false;
        state.authenticated = true;
      })
      .addCase(verifyEmailOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Invalid verification code";
      });
  },
});

export const { setEmail, setAuthenticated, reset } = authSlice.actions;
export const authReducer = authSlice.reducer;
