
export type HeaderProps = {
  connected: boolean;
  walletAddress?: string;
  connect: () => Promise<void>;
};

export type MessageCardProps = {
  connected: boolean;
  message: string;
  setMessage: (m: string) => void;
  wallet: { signMessage: (msg: string) => Promise<string> } | null;
  history: any[];
  setHistory: (h: any[]) => void;
  saveHistory: (h: any[]) => void;
};

export type HistoryProps = {
  history: Array<{ message: string; signature: string; isValid?: boolean; signer?: string }>;
  clearHistory: () => void;
};