import { useEffect, useState } from "react";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { useAppDispatch, useAppSelector } from "../../../stores/hooks";
import {
  signAndVerify,
  setCurrentMessage,
  clearStatus,
} from "../../../stores/slices/signatureSlice";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../components/ui/card";
import { Textarea } from "../../../components/ui/textarea";
import { Button } from "../../../components/ui/button";

export default function SignaturePage() {
  const dispatch = useAppDispatch();
  const { primaryWallet } = useDynamicContext();
  const { currentMessage, loading, success, error } = useAppSelector(
    (s) => s.signature
  );
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSign = async () => {
    if (!currentMessage.trim()) {
      setLocalError("Please enter a message to sign");
      return;
    }
    if (!primaryWallet) {
      setLocalError("No wallet connected");
      return;
    }
    setLocalError(null);
    dispatch(clearStatus());
    await dispatch(
      signAndVerify({ wallet: primaryWallet, message: currentMessage })
    );
  };

  useEffect(() => {
    return () => {
      dispatch(clearStatus());
    };
  }, [dispatch]);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Sign a Message</CardTitle>
          <CardDescription>
            Sign with your wallet and verify on backend
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter your message..."
            value={currentMessage}
            onChange={(e) => {
              if (success || error) dispatch(clearStatus());
              dispatch(setCurrentMessage(e.target.value));
            }}
            disabled={loading}
            rows={5}
          />
          {(localError || error) && (
            <div className="rounded-md border border-red-tint2 bg-red-tint1 p-3 text-red-tint3 text-sm">
              {localError || error}
            </div>
          )}
          {success && (
            <div className="rounded-md border border-green-tint0 bg-green-tint5 p-3 text-green-tint1 text-sm">
              Message signed and verified successfully.
            </div>
          )}
          <div>
            <Button
              onClick={handleSign}
              disabled={loading || !primaryWallet || !currentMessage.trim()}
            >
              {loading ? "Signing..." : "Sign & Verify"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
