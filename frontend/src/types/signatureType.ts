export interface VerifySignatureResponse {
  isValid: boolean;
  signer: string | null;
  originalMessage: string;
  error?: string;
}

export interface SignedMessage {
  id: string;
  message: string;
  signedMessage: string;
  signature: string;
  timestamp: number;
}

export interface SignAndVerifyResult extends SignedMessage {
  isValid?: boolean;
  signer?: string | null;
  error?: string;
}
