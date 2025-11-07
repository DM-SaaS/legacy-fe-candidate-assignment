import { Toaster } from 'sonner';
import { EmbeddedWallet } from "./embebbed-wallet";


export const App = () => {
  return (
    <>
      <EmbeddedWallet />
      <Toaster />
    </>
  );
};
