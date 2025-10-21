import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { mfaService } from "../../services/mfaService";
import type {
  DynamicMfaHook,
  MfaDevice,
  MfaSetupData,
} from "../../types/dynamicXyzType";

interface MfaState {
  enabled: boolean | null;
  loading: boolean;
  error: string | null;
  setup?: MfaSetupData | null;
  backupCodes?: string[];
  devices: MfaDevice[];
}

const initialState: MfaState = {
  enabled: null,
  loading: false,
  error: null,
  setup: null,
  backupCodes: [],
  devices: [],
};

export const loadMfaStatus = createAsyncThunk(
  "mfa/loadStatus",
  async (args: { mfaHook: DynamicMfaHook }) => {
    const enabled = await mfaService.isMfaEnabled(args.mfaHook);
    return enabled;
  }
);

export const verifyMfaLogin = createAsyncThunk(
  "mfa/verifyLogin",
  async (args: { mfaHook: DynamicMfaHook; otp: string }) => {
    await mfaService.verifyLogin(args.mfaHook, args.otp);
    return true;
  }
);

export const startMfaSetup = createAsyncThunk(
  "mfa/startSetup",
  async (args: { mfaHook: DynamicMfaHook }) => {
    const setup = await mfaService.startSetup(args.mfaHook);
    return setup;
  }
);

export const completeMfaSetup = createAsyncThunk(
  "mfa/completeSetup",
  async (args: { mfaHook: DynamicMfaHook; otp: string }) => {
    await mfaService.verifyAndEnable(args.mfaHook, args.otp);
    const [codes, devices] = await Promise.all([
      mfaService.getBackupCodes(args.mfaHook),
      mfaService.getDevices(args.mfaHook),
    ]);
    return { codes, devices } as { codes: string[]; devices: MfaDevice[] };
  }
);

export const loadMfaDevices = createAsyncThunk(
  "mfa/loadDevices",
  async (args: { mfaHook: DynamicMfaHook }) => {
    const devices = await mfaService.getDevices(args.mfaHook);
    return devices;
  }
);

const mfaSlice = createSlice({
  name: "mfa",
  initialState,
  reducers: {
    setEnabled(state, action: PayloadAction<boolean>) {
      state.enabled = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
    acknowledgeBackupCodes(state) {
      state.backupCodes = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadMfaStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadMfaStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.enabled = action.payload;
      })
      .addCase(loadMfaStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load MFA status";
      })
      .addCase(loadMfaDevices.fulfilled, (state, action) => {
        state.devices = action.payload;
      })
      .addCase(verifyMfaLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyMfaLogin.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(verifyMfaLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Invalid verification code";
      })
      .addCase(startMfaSetup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startMfaSetup.fulfilled, (state, action) => {
        state.loading = false;
        state.setup = action.payload;
      })
      .addCase(startMfaSetup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to start MFA setup";
      })
      .addCase(completeMfaSetup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(completeMfaSetup.fulfilled, (state, action) => {
        state.loading = false;
        state.enabled = true;
        state.setup = null;
        state.backupCodes = action.payload.codes;
        state.devices = action.payload.devices;
      })
      .addCase(completeMfaSetup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Invalid verification code";
      });
  },
});

export const { setEnabled, clearError } = mfaSlice.actions;
export const { acknowledgeBackupCodes } = mfaSlice.actions;
export const mfaReducer = mfaSlice.reducer;
