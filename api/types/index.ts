export interface VerificationRequest {
  message: string;
  signature: string;
}

export interface VerificationResponse {
  isValid: boolean;
  signer: string;
  originalMessage: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
}
