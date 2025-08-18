import { Route, Routes, BrowserRouter } from "react-router";

import { MainLayout } from "@/layouts/main";
import { Login } from "@/pages/login";
import { NotFound } from "@/pages/404";
import { Home } from "@/pages/home";
import { Settings } from "@/pages/settings";

export const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
