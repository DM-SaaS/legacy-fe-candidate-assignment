import { Navigate, useLocation } from "react-router-dom";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import type { ReactElement } from "react";
import { ROUTES } from "./routes";

export function RequireAuth({ children }: { children: ReactElement }) {
  const { primaryWallet, sdkHasLoaded, user } = useDynamicContext();
  const location = useLocation();
  if (!sdkHasLoaded) return null;
  if (!primaryWallet || !user?.userId)
    return <Navigate to={ROUTES.LOGIN_ROOT} replace />;
  if (location.pathname.startsWith("/portal")) {
    return children;
  }
  return children;
}

export function NonRequireAuth({ children }: { children: ReactElement }) {
  const { primaryWallet, sdkHasLoaded, user } = useDynamicContext();
  if (!sdkHasLoaded) return null;
  return primaryWallet && user?.userId ? (
    <Navigate to={ROUTES.PORTAL_ROOT} replace />
  ) : (
    children
  );
}
