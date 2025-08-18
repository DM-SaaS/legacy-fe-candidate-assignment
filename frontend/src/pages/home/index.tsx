import { useState } from "react";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { Box, TextField, Button, Grid, Paper, Typography } from "@mui/material";
import { useLocalStorage } from "usehooks-ts";
import { LOCAL_STORAGE_KEYS } from "@/constants/local-storage";
import { MessageList } from "@/components/message-list";
import type { MessageItem } from "@/types/message";
import { JSONViewer } from "@/components/json-viewer";
import { httpClient } from "@/api/http-client";

export const Home = () => {
  const { user } = useDynamicContext();
  const [userHistory, setUserHistory] = useLocalStorage<MessageItem[]>(
    LOCAL_STORAGE_KEYS.USER_HISTORY + user?.email,
    []
  );

  const [message, setMessage] = useState("");
  const [signature, setSignature] = useState("");
  const [verifyResult, setVerifyResult] = useState();
  const [isSigning, setIsSigning] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const { primaryWallet } = useDynamicContext();

  const handleClickMessage = (item: MessageItem) => {
    setMessage(item.message);
    setSignature(item.signature);
    setVerifyResult(undefined);
  };

  const handleSignMessage = async () => {
    if (!primaryWallet) return;

    setIsSigning(true);

    try {
      const signature = await primaryWallet.signMessage(message);

      if (!signature) {
        throw new Error("Invalid signature");
      }

      setSignature(signature);
      setUserHistory((prev) => [
        {
          message,
          signature,
          timestamp: new Date(),
        },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSigning(false);
    }
  };

  const handleVerify = async () => {
    setIsVerifying(true);

    const response = await httpClient.post("signature/verify-signature", {
      message,
      signature,
    });
    setVerifyResult(response.data);

    setIsVerifying(false);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} sx={{ height: "100%" }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Signed Messages
            </Typography>
            <MessageList
              items={userHistory}
              onClickMessage={handleClickMessage}
            />
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper
            sx={{
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Typography variant="h6">Sign a new message</Typography>
            <TextField
              label="Message"
              multiline
              rows={10}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSignature("");
              }}
            />
            <Button
              variant="contained"
              color="primary"
              sx={{ mb: 2 }}
              onClick={handleSignMessage}
              disabled={!message.trim() || isSigning}
            >
              Sign
            </Button>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ wordWrap: "break-word" }}
            >
              Signature: {signature}
            </Typography>
            <Button
              variant="contained"
              color="primary"
              sx={{ mb: 2 }}
              onClick={handleVerify}
              disabled={!signature.trim() || isVerifying}
            >
              Verify
            </Button>
            {verifyResult ? <JSONViewer data={verifyResult} /> : null}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
