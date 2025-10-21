import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../stores/hooks";
import { useMfa } from "@dynamic-labs/sdk-react-core";
import {
  loadMfaStatus,
  startMfaSetup,
  completeMfaSetup,
  loadMfaDevices,
  clearError,
} from "../../../stores/slices/mfaSlice";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Loader2 } from "lucide-react";

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const mfaHook = useMfa();
  const { enabled, loading, setup } = useAppSelector((s) => s.mfa);

  useEffect(() => {
    dispatch(loadMfaStatus({ mfaHook }));
    dispatch(loadMfaDevices({ mfaHook }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (enabled === false && !setup && !loading) {
      dispatch(startMfaSetup({ mfaHook }));
    }
  }, [enabled, setup, loading, dispatch, mfaHook]);

  return (
    <div className="p-6 max-w-3xl mx-auto w-full space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Two-Factor Authentication (MFA)</CardTitle>
          <CardDescription>
            Protect your account by requiring a code from an authenticator app
            when signing in.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="font-medium">Status</p>
              <p className={enabled ? "text-green-tint1" : "text-gray-tint3"}>
                {enabled === null
                  ? "Checking..."
                  : enabled
                  ? "Enabled"
                  : "Disabled"}
              </p>
            </div>
          </div>

          {enabled === true && (
            <div className="rounded-md border border-green-tint0 bg-green-tint5 p-4 text-green-tint1 text-sm">
              MFA is enabled on your account.
            </div>
          )}
        </CardContent>
      </Card>

      {enabled === false && <SetupWithQr />}
    </div>
  );
}

function SetupWithQr() {
  const { setup, loading, error } = useAppSelector((s) => s.mfa);
  const dispatch = useAppDispatch();
  const mfaHook = useMfa();
  const [otp, setOtp] = useState("");

  if (!setup) return null;

  return (
    <Card className="max-h-[80vh] overflow-y-auto">
      <CardHeader>
        <CardTitle>MFA Setup</CardTitle>
        <CardDescription>Scan the QR and verify to enable MFA.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-sm font-medium">Scan with your authenticator</p>
            <img
              src={setup.qrCodeDataUrl}
              alt="MFA QR code"
              className="w-full max-w-[280px] h-auto rounded-md border"
            />
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">Manual secret:</p>
              <div className="mt-2 rounded-md border p-2 font-mono text-sm break-all">
                {setup.secret}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Input
                placeholder="000000"
                inputMode="numeric"
                value={otp}
                onChange={(e) => {
                  dispatch(clearError());
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                }}
                className="w-[160px] text-center tracking-[6px] font-mono"
              />
              <Button
                onClick={async () => {
                  const res = await dispatch(
                    completeMfaSetup({ mfaHook, otp })
                  );

                  if (completeMfaSetup.fulfilled.match(res)) {
                    dispatch(loadMfaStatus({ mfaHook }));
                  }
                }}
                disabled={loading || otp.length !== 6}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="animate-spin" size={16} />
                    Enabling...
                  </span>
                ) : (
                  "Enable MFA"
                )}
              </Button>
            </div>
            {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
