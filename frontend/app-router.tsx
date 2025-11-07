import { useDynamicContext } from "@dynamic-labs/sdk-react-core";

import { Authentication } from "./authentication";
import { SignedMessages } from "./signed-messages";

export const AppRouter = () => {
  const { user } = useDynamicContext();

  if (!user) {
    return <Authentication />;
  }

  return <SignedMessages />;
};

