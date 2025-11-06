import { useDynamicContext } from "@dynamic-labs/sdk-react-core";

import { Authentication } from "./authentication";

export const EmbeddedWallet = () => {
  const { user } = useDynamicContext();

  if (!user) {
    return <Authentication />;
  }

  return <></>;
};
