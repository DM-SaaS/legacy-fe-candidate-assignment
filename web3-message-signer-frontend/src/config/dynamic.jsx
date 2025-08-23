import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";

export const dynamicConfig = {
  environmentId: import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID,
  settings: {
    environmentId: import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID,
    walletList: ["metamask"],
    enableLogging: false,
  },
  walletConnectors: [EthereumWalletConnectors],
};

export const DynamicProvider = ({ children }) => {
  try {
    return (
      <DynamicContextProvider config={dynamicConfig}>
        {children}
      </DynamicContextProvider>
    );
  } catch (error) {
    return (
      <DynamicContextProvider {...dynamicConfig}>
        {children}
      </DynamicContextProvider>
    );
  }
};
