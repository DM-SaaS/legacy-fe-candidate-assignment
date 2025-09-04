import { useEffect, useRef, useState } from "react";
import { useConnectWithOtp } from "@dynamic-labs/sdk-react-core";
import OtpInput from "react-otp-input";
import { useNavigate } from "react-router-dom";
import { useIsLoggedIn } from "@dynamic-labs/sdk-react-core";

export default function EmailLogin() {
  const [email, setEmail] = useState("");
  const [phase, setPhase] = useState<"idle" | "code">("idle");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [cooldown, setCooldown] = useState(0);
  const [verified, setVerified] = useState(false);
  const [isLoginByEmail, setIsLoginByEmail] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const verifiedOnceRef = useRef(false);

  const navigate = useNavigate();
  const isLoggedIn = useIsLoggedIn();

  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  useEffect(() => {
    if (otp.length === 6 && !verifying && !verifiedOnceRef.current) {
      void onVerify(otp);
    }
  }, [otp, verifying]);

  useEffect(() => {
    if (isLoggedIn) {
      setTimeout(() => navigate("/home"), 2000);
    }
  }, [isLoggedIn, navigate]);

  function maskEmail(v: string) {
    const [user, domain] = v.split("@");
    if (!user || !domain) return v;
    const head = user.slice(0, 3);
    const tail = user.slice(-3);
    return `${head}${user.length > 6 ? "…" : ""}${tail}@${domain}`;
  }

  async function onSend() {
    setError(undefined);
    try {
      setIsLoginByEmail(true);
      await connectWithEmail(email);
      setPhase("code");
      setCooldown(30);
    } catch (e: any) {
      setError(e?.message ?? "Failed to send OTP");
    } finally {
      setIsLoginByEmail(false);
    }
  }

  async function onVerify(code: string) {
    if (verifying || verifiedOnceRef.current) return;
    setVerifying(true);
    setError(undefined);
    try {
      const result = await verifyOneTimePassword(code);
      if (result) {
        setVerified(true);
        verifiedOnceRef.current = true;
      } else {
        setVerified(false);
      }
    } catch (e: any) {
      setVerified(false);
      const msg = e?.message ?? "Invalid code, please try again";
      setError(msg);
      if (
        String(e?.code) === "invalid_email_verification" ||
        /invalid/i.test(msg)
      ) {
        setPhase("idle");
        setOtp("");
      }
    } finally {
      setVerifying(false);
    }
  }

  async function resend() {
    if (cooldown > 0) return;
    await onSend();
  }

  return (
    <div className="rounded-2xl border border-emerald-700/40 bg-gradient-to-br from-teal-900 via-emerald-900 to-cyan-900 p-7 shadow-2xl space-y-6">
      {phase === "idle" && (
        <div className="space-y-5">
          <h2 className="text-2xl font-bold text-center text-emerald-200 tracking-wide">
            OTP Login
          </h2>
          <div className="space-y-2">
            <label className="block text-sm text-emerald-300">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-cyan-950 border border-emerald-700/40 px-3 py-2 text-emerald-100 placeholder-cyan-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <button
            disabled={!email || isLoginByEmail}
            onClick={onSend}
            className="w-full inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 px-3 py-2 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 disabled:opacity-50"
          >
            {isLoginByEmail ? "Sending..." : "Send OTP"}
          </button>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>
      )}

      {phase === "code" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setPhase("idle");
                setOtp("");
                setError(undefined);
                setVerified(false);
                verifiedOnceRef.current = false;
              }}
              className="text-sm text-cyan-400 hover:text-emerald-300"
            >
              ← Back
            </button>
            <div className="text-sm text-emerald-400"></div>
          </div>

          <div className="flex flex-col items-center text-center space-y-3">
            <h2 className="text-xl font-semibold text-emerald-100">
              Enter your code
            </h2>
            <div className="w-12 h-12 rounded-full bg-cyan-950 border border-emerald-700/40 flex items-center justify-center">
              <span className="text-emerald-300 text-lg">🔒</span>
            </div>
            <p className="text-sm text-emerald-300">
              Code sent to <b>{maskEmail(email)}</b>
            </p>
          </div>

          <div className="flex flex-col items-center">
            <OtpInput
              value={otp}
              onChange={(v) => !verifiedOnceRef.current && setOtp(v)}
              numInputs={6}
              shouldAutoFocus
              inputType="tel"
              containerStyle={{
                display: "flex",
                justifyContent: "center",
                gap: "0.5rem",
              }}
              inputStyle={{
                fontSize: "1.5rem",
                width: "2.7rem",
                height: "2.7rem",
                borderRadius: "0.7rem",
                border: "1.5px solid #059669",
                backgroundColor: "#083344",
                color: "#a7f3d0",
                fontWeight: "bold",
                textAlign: "center",
                outline: "none",
                opacity: verifiedOnceRef.current ? 0.6 : 1,
              }}
              renderInput={(props) => <input {...props} />}
            />
            <p className="text-sm text-emerald-400 mt-2">
              {verified && "✅ Verified"}
            </p>
            {verifying && (
              <p className="text-sm text-cyan-400 mt-1">Verifying…</p>
            )}
          </div>

          <div className="text-center text-sm mt-2">
            <span className="text-cyan-400">Didn't get a code? </span>
            <button
              onClick={resend}
              disabled={cooldown > 0 || verifying}
              className="text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
            >
              {cooldown > 0 ? `Re-send in ${cooldown}s` : "Re-send code"}
            </button>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </div>
      )}
    </div>
  );
}