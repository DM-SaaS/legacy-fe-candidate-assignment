import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../stores/hooks";
import { useConnectWithOtp } from "@dynamic-labs/sdk-react-core";
import { ROUTES } from "../../../routers/routes";
import { sendOtp, setEmail } from "../../../stores/slices/authSlice";

export default function SignInPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { email, loading, error } = useAppSelector((s) => s.auth);
  const otpHook = useConnectWithOtp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(
      sendOtp({ email, connectWithEmail: otpHook.connectWithEmail })
    );

    if (sendOtp.fulfilled.match(result)) {
      navigate(ROUTES.LOGIN_OTP);
    }
  };

  return (
    <>
      <h2 className="mb-10 text-2xl text-center">Sign in</h2>

      <form
        className="w-full max-w-sm mx-auto space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="space-y-3">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Username"
            className="h-[40px] w-[320px]"
            value={email}
            onChange={(e) => dispatch(setEmail(e.target.value))}
          />
        </div>

        <Button
          type="submit"
          variant="default"
          className="w-[320px] h-[40px] text-sm mt-3"
          disabled={loading || !email}
        >
          {loading ? "Sending..." : "Continue"}
        </Button>
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </form>
    </>
  );
}
