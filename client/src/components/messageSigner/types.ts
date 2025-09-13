export interface SigningHistoryEntry {
  id: string;
  message: string;
  signature: string;
  signer: string;
  isValid: boolean;
  timestamp: number;
}
