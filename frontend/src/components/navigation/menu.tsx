import { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  ChevronsLeft,
  ChevronsRight,
  Signature,
  History,
  Settings,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";

type MenuLink = {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  isActive: (pathname: string) => boolean;
};

const menuLinks: MenuLink[] = [
  {
    href: "/portal/signature",
    label: "Signature",
    Icon: Signature,
    isActive: (p) => p.startsWith("/portal/signature"),
  },
  {
    href: "/portal/history",
    label: "History",
    Icon: History,
    isActive: (p) => p.startsWith("/portal/history"),
  },
  {
    href: "/portal/settings",
    label: "Settings",
    Icon: Settings,
    isActive: (p) => p.startsWith("/portal/settings"),
  },
];

const Menu = ({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}) => {
  const { pathname } = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user } = useDynamicContext();

  return (
    <div className="flex h-[calc(100vh-80px)]">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "bg-white flex-col transition-all duration-300 hidden md:flex",
          isCollapsed ? "w-16" : "w-[287px]"
        )}
      >
        <nav className="flex-1 mt-2">
          {menuLinks.map(({ href, label, Icon, isActive }) => (
            <Link
              key={href}
              to={href}
              className={cn(
                "flex items-center px-4 py-2 mb-2 cursor-pointer text-gray-tint2 hover:bg-gray-tint0 hover:text-primary can-click",
                {
                  "bg-gray-tint0 text-primary border-l-[4px] border-primary":
                    isActive(pathname),
                }
              )}
            >
              <Icon className="w-5" />
              {!isCollapsed && <span className="text-sm ml-2">{label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 flex items-center justify-between gap-2">
          {!isCollapsed && user?.email && (
            <span className="flex-1 text-xs text-gray-tint2 truncate text-left">
              {user.email}
            </span>
          )}
          {isCollapsed ? (
            <ChevronsRight
              className="w-5 text-gray-tint2 cursor-pointer"
              onClick={() => setIsCollapsed(false)}
            />
          ) : (
            <ChevronsLeft
              className="w-5 text-gray-tint2 cursor-pointer"
              onClick={() => setIsCollapsed(true)}
            />
          )}
        </div>
      </aside>

      {/* Mobile flyout */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={onCloseMobile}
          />
          <div className="absolute top-0 left-0 h-full w-72 bg-white shadow-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-semibold">Menu</span>
              <button
                className="p-2 rounded-md border border-gray-tint7 can-click"
                onClick={onCloseMobile}
                aria-label="Close menu"
              >
                <ChevronsLeft className="w-5 text-gray-tint2" />
              </button>
            </div>
            {user?.email && (
              <div
                className="mb-3 text-xs text-gray-tint2 truncate"
                title={user.email}
              >
                {user.email}
              </div>
            )}
            <nav className="space-y-1">
              {menuLinks.map(({ href, label, Icon, isActive }) => (
                <Link
                  key={href}
                  to={href}
                  onClick={onCloseMobile}
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md cursor-pointer text-gray-tint2 hover:bg-gray-tint0 hover:text-primary",
                    isActive(pathname) && "bg-gray-tint0 text-primary"
                  )}
                >
                  <Icon className="w-5" />
                  <span className="text-sm ml-2">{label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1 p-4 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Menu;
