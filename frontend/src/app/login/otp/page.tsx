import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../stores/hooks";
import { useConnectWithOtp } from "@dynamic-labs/sdk-react-core";
import { useState } from "react";
import { ROUTES } from "../../../routers/routes";
import { setEmail, verifyEmailOtp } from "../../../stores/slices/authSlice";

export default function OtpPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { loading, error } = useAppSelector((s) => s.auth);
  const otpHook = useConnectWithOtp();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    const otp = String(data.get("code") || "").trim();

    if (!otp) return;

    setSubmitting(true);

    const result = await dispatch(
      verifyEmailOtp({
        otp,
        verifyOneTimePassword: otpHook.verifyOneTimePassword,
      })
    );

    if (verifyEmailOtp.fulfilled.match(result)) {
      return;
    } else {
      setSubmitting(false);
    }
  };

  const handleBackToSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setEmail(""));
    navigate(ROUTES.LOGIN_SIGN_IN);
  };

  return (
    <>
      <h2 className="mb-5 text-2xl text-center"> OTP Authentication</h2>

      <p className="mb-8 text-sm text-center">
        Enter the code displayed in your e-mail address
      </p>

      <form
        className="w-full max-w-sm mx-auto space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="space-y-3">
          <Label htmlFor="email">Code</Label>
          <Input
            id="code"
            name="code"
            type="text"
            placeholder="Code"
            className="h-[40px] w-[320px]"
          />
        </div>

        <div className="mt-3 flex w-[320px] items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            className="h-[40px] px-3 text-sm cursor-pointer hover:text-primary hover:bg-transparent"
            onClick={handleBackToSignIn}
          >
            Back to sign in
          </Button>
          <Button
            type="submit"
            variant="default"
            className="h-[40px] px-4 text-sm"
            disabled={loading || submitting}
          >
            {loading || submitting ? "Verifying..." : "Continue"}
          </Button>
        </div>
        {error && (
          <p className="text-sm text-red-600 mt-2 text-center">{error}</p>
        )}
      </form>
    </>
  );
}
