import { useState } from "react";
import { AlertCircle, LogOut, Lock, RefreshCw } from "lucide-react";
import { useWallet } from "../../hooks/useWallet";
import { useSignatureHistory } from "../../hooks/useSignatureHistory";
import { useNotification } from "../../contexts/NotificationContext";
import { apiService } from "../../services/apiService";
import { MessageSigningForm } from "./MessageSigningForm";
import { SignatureHistory } from "./SignatureHistory";
import { WalletInfo } from "./WalletInfo";
import { Button } from "../UI/Button";
import { Notification } from "../UI/Notification";

export const Dashboard = () => {
  const { wallet, connect, disconnect, signMessage, isConnecting, error } = useWallet();
  const { signatures, addSignature, clearHistory } = useSignatureHistory();
  const { showNotification } = useNotification();
  const [isSigningLoading, setIsSigningLoading] = useState(false);

  const handleSignMessage = async (message) => {
    setIsSigningLoading(true);
    try {
      const signature = await signMessage(message);
      const verificationResult = await apiService.verifySignature(message, signature);

      addSignature({
        message,
        signature,
        verificationResult,
      });

      showNotification(
        verificationResult.isValid
          ? "Message signed and verified successfully!"
          : "Message signed but verification failed",
        verificationResult.isValid ? "success" : "error"
      );
    } catch (error) {
      console.error("Signing error:", error);
      showNotification(`Signing failed: ${error.message}`, "error");
    } finally {
      setIsSigningLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Notification />

      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1 className="dashboard-title">Web3 Message Signer</h1>
          <div className="header-actions">
            {wallet ? (
              <div className="wallet-status">
                <div className="status-connected">
                  <div className="status-dot"></div>
                  Connected
                </div>
                <Button variant="secondary" onClick={disconnect}>
                  <LogOut className="icon-small" />
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button onClick={connect} disabled={isConnecting}>
                {isConnecting ? (
                  <>
                    <RefreshCw className="icon-small animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Lock className="icon-small" />
                    Connect Wallet
                  </>
                )}
              </Button>
            )}
          </div>
        </header>

        {wallet && <WalletInfo wallet={wallet} />}

        {error && (
          <div className="error-message">
            <div className="error-content">
              <AlertCircle className="icon-small" />
              <span className="error-text">{error}</span>
            </div>
          </div>
        )}

        <div className="dashboard-grid">
            <div className="dashboard-left">
              <MessageSigningForm 
                onSignature={handleSignMessage} 
                isLoading={isSigningLoading} 
              />
            </div>

            <div className="dashboard-right">
              <SignatureHistory 
                signatures={signatures} 
                onClear={clearHistory} 
              />
            </div>
          </div>
      </div>
    </div>
  );
};

