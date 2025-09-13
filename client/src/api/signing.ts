import { http } from './http';
import { useMutation } from '@tanstack/react-query';

export interface VerifySignaturePayload {
  message: string;
  signature: string;
}

export interface VerifySignatureResponse {
  isValid: boolean;
  signer: string;
  originalMessage: string;
}

export function useVerifySignature() {
  return useMutation<VerifySignatureResponse, unknown, VerifySignaturePayload>({
    mutationFn: (vars) => http.post<VerifySignatureResponse>('/api/verify-signature', vars),
  });
}
