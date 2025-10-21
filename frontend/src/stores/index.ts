import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./slices/authSlice";
import { mfaReducer } from "./slices/mfaSlice";
import { signatureReducer } from "./slices/signatureSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mfa: mfaReducer,
    signature: signatureReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
