import { Toaster } from 'sonner';
import { EmbeddedWallet } from "./embebbed-wallet";


export const App = () => {
  return (
    <>
      <h1>Web3 Message Signer & Verifier</h1>
      <EmbeddedWallet />
      <Toaster />
    </>
  );
};
