import type { Wallet } from "@dynamic-labs/sdk-react-core";
import type {
  SignAndVerifyResult,
  VerifySignatureResponse,
} from "../types/signatureType";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

async function fetchNonce(): Promise<string> {
  const res = await fetch(`${API_URL}/nonce`);
  if (!res.ok) throw new Error("Failed to fetch nonce");
  const data = await res.json();
  return data.nonce;
}

export const signatureService = {
  async signMessage(
    wallet: Wallet,
    message: string
  ): Promise<SignAndVerifyResult> {
    if (message.includes("[nonce:")) {
      throw new Error(
        'Message cannot contain "[nonce:" pattern - this is reserved for security'
      );
    }

    const nonce = await fetchNonce();
    const messageWithNonce = `${message} [nonce:${nonce}]`;
    const signature = await wallet.signMessage(messageWithNonce);

    if (!signature)
      throw new Error("Failed to sign message - no signature returned");

    const timestamp = Date.now();
    return {
      id: timestamp.toString(),
      message,
      signedMessage: messageWithNonce,
      signature,
      timestamp,
    };
  },

  async verifyWithBackend(
    signedMessage: string,
    signature: string
  ): Promise<VerifySignatureResponse> {
    const res = await fetch(`${API_URL}/verify-signature`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: signedMessage, signature }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        isValid: false,
        signer: null,
        originalMessage: signedMessage,
        error: data?.error || "Verification failed",
      };
    }
    return data as VerifySignatureResponse;
  },
};
