import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../index.css";
import { Provider } from "react-redux";
import { store } from "../stores";
import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import { AppRouter } from "../routers/appRouter";

const environmentId = import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DynamicContextProvider
      settings={{
        environmentId: environmentId || "",
        walletConnectors: [EthereumWalletConnectors],
      }}
    >
      <Provider store={store}>
        <AppRouter />
      </Provider>
    </DynamicContextProvider>
  </StrictMode>
);
