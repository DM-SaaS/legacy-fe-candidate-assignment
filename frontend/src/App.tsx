import { Suspense } from "react";

import { DynamicContextProvider } from "@dynamic-labs/sdk-react-core";
import { EthereumWalletConnectors } from "@dynamic-labs/ethereum";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";

import { Error } from "@/components/error";
import { Loading } from "@/components/loading";
import { AppRoutes } from "@/routes";
import { theme } from "@/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Suspense fallback={<Loading />}>
        <ErrorBoundary fallback={<Error />}>
          <DynamicContextProvider
            settings={{
              environmentId: import.meta.env.VITE_DYNAMIC_ENVIRONMENT_ID,
              walletConnectors: [EthereumWalletConnectors],
            }}
          >
            <AppRoutes />
          </DynamicContextProvider>
        </ErrorBoundary>
      </Suspense>
    </ThemeProvider>
  );
}

export default App;
