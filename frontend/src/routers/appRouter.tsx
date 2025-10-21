import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginLayout from "../app/login/layout";
import SignInPage from "../app/login/sign-in/page";
import HistoryPage from "../app/portal/history/page";
import PortalLayout from "../app/portal/layout";
import SettingsPage from "../app/portal/settings/page";
import SignaturePage from "../app/portal/signature/page";
import OtpPage from "../app/login/otp/page";
import { ROUTES } from "./routes";
import { RequireAuth } from "./authGuard";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to={ROUTES.LOGIN_SIGN_IN} replace />}
        />
        <Route path={ROUTES.LOGIN_ROOT} element={<LoginLayout />}>
          <Route index element={<Navigate to="sign-in" replace />} />
          <Route path="sign-in" element={<SignInPage />} />
          <Route path="otp" element={<OtpPage />} />
        </Route>
        <Route
          path={ROUTES.PORTAL_ROOT}
          element={
            <RequireAuth>
              <PortalLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="signature" replace />} />
          <Route path="signature" element={<SignaturePage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route
          path="*"
          element={<Navigate to={ROUTES.PORTAL_ROOT} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
