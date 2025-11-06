import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { DynamicEmbeddedWidget } from "@dynamic-labs/sdk-react-core";

export const EmbeddedWallet = () => {
  return (
    <DynamicContextProvider settings={{ 
      environmentId: import.meta.env.VITE_DYNAMIC_XYZ_ENVIRONMENT_ID,
      walletConnectors: [ EthereumWalletConnectors],
    }}>
      <DynamicEmbeddedWidget />
    </DynamicContextProvider>
  );
};  