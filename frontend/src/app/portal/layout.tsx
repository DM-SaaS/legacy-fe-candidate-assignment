import { useState } from "react";
import { Header } from "../../components/navigation/header";
import Menu from "../../components/navigation/menu";
import { RequireAuth } from "../../routers/authGuard";

export default function PortalLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <RequireAuth>
      <div className="min-h-full w-full text-[14px] bg-gray-tint5">
        <div className="h-full w-full flex flex-col">
          <Header onOpenMenu={() => setMobileMenuOpen(true)} />
          <div className="flex-1 min-h-0">
            <Menu
              mobileOpen={mobileMenuOpen}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      </div>
    </RequireAuth>
  );
}
