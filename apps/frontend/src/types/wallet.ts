export type Wallet = {
  address: string;
  signMessage: (message: string) => Promise<string>;
};

export type UseInjectedWalletResult = {
  wallet: Wallet | null;
  connect: () => Promise<void>;
};
