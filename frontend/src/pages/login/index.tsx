import { useEffect, useState } from "react";

import {
  useConnectWithOtp,
  useEmbeddedWallet,
} from "@dynamic-labs/sdk-react-core";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";

import { Logo } from "@/components/logo";
import { useNavigate } from "react-router";
import { OTPInput } from "@/components/otp-input";

export const Login = () => {
  const { createEmbeddedWallet } = useEmbeddedWallet();
  const navigate = useNavigate();

  const [isOtpForm, setIsOtpForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isInvalidOtp, setIsInvalidOtp] = useState(false);

  const [email, setEmail] = useState("");
  const [otpCode, setOtpCode] = useState("");

  const { connectWithEmail, verifyOneTimePassword } = useConnectWithOtp();

  const handleSubmitEmail = async () => {
    setIsLoading(true);
    await connectWithEmail(email);
    setIsLoading(false);

    setIsOtpForm(true);
  };

  const handleSubmitOtpCode = async () => {
    setIsLoading(true);

    try {
      const response = await verifyOneTimePassword(otpCode);

      console.log(response);

      await createEmbeddedWallet();

      navigate("/");
    } catch (err) {
      console.error(err);
      setIsInvalidOtp(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (otpCode.length === 6) {
      handleSubmitOtpCode();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpCode]);

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={3}
        sx={{
          mt: 8,
          p: 4,
          borderRadius: 2,
          textAlign: "center",
        }}
      >
        <Logo />
        <Typography variant="h6" sx={{ mb: 4 }}>
          Web3 Message Signer & Verifier
        </Typography>

        <Box display="flex" flexDirection="column" gap={2} component="form">
          {isOtpForm ? (
            <>
              <Typography variant="body1">Enter your OTP</Typography>
              <OTPInput value={otpCode} onChange={setOtpCode} />
              {isInvalidOtp ? (
                <Typography variant="body2" color="error">
                  Invalid OTP Code
                </Typography>
              ) : null}
            </>
          ) : (
            <TextField
              label="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              fullWidth
            />
          )}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            loading={isLoading}
            disabled={isLoading}
            onClick={isOtpForm ? handleSubmitOtpCode : handleSubmitEmail}
          >
            Continue
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};
