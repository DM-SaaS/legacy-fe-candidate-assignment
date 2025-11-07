import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import React from "react";
import ReactDOM from "react-dom/client";

import { App } from "./app";
import { SignedMessagesProvider } from "./signed-messages.context";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DynamicContextProvider settings={{ 
      environmentId: import.meta.env.VITE_DYNAMIC_XYZ_ENVIRONMENT_ID,
      walletConnectors: [EthereumWalletConnectors],
    }}>
      <SignedMessagesProvider>
        <App />
      </SignedMessagesProvider>
    </DynamicContextProvider>
  </React.StrictMode>
);
