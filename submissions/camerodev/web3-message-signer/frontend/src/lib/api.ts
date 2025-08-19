import axios from 'axios';

export type VerifyPayload = { message: string; signature: string };
export type VerifyResponse = {
  isValid: boolean;
  signer: string | null;
  originalMessage: string;
};

const baseURL = import.meta.env.VITE_API_BASE as string;
if (!baseURL) {
  throw new Error(
    'VITE_API_BASE is not defined. Put it in frontend/.env (e.g. http://localhost:4000/api)'
  );
}

export async function verifySignature(payload: VerifyPayload): Promise<VerifyResponse> {
  const { data } = await axios.post<VerifyResponse>(`${baseURL}/verify-signature`, payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  return data;
}
