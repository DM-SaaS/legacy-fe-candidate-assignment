import { LogOut, Menu as MenuIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../routers/routes";
import { useDynamicContext } from "@dynamic-labs/sdk-react-core";
import { useAppDispatch } from "../../stores/hooks";
import { reset } from "../../stores/slices/authSlice";

export function Header({ onOpenMenu }: { onOpenMenu?: () => void }) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { primaryWallet, handleLogOut } = useDynamicContext();
  const handleLogout = async () => {
    try {
      await handleLogOut();
    } catch {
      console.error("Failed to logout");
    }
    dispatch(reset());
    navigate(ROUTES.LOGIN_SIGN_IN);
  };

  const address = primaryWallet?.address || "";

  return (
    <div className="flex items-center">
      <aside className="hidden md:flex w-[287px] bg-white p-4 h-[76px] items-center border-b-1 border-gray-tint0">
        <Link to={ROUTES.PORTAL_ROOT} className="can-click">
          <div className="text-lg font-bold text-primary">Message Signer</div>
        </Link>
      </aside>
      <header className="h-[76px] flex-1 flex items-center justify-between bg-white p-4 border-b-1 border-gray-tint0">
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            className="p-2 rounded-md border border-gray-tint7 can-click"
            onClick={onOpenMenu}
          >
            <MenuIcon className="w-6 text-gray-tint2" />
          </button>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-4">
          {address && (
            <span className="font-mono text-sm text-gray-tint2 truncate max-w-[140px] md:max-w-none">
              {address}
            </span>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 p-1 cursor-pointer hover:opacity-80"
            aria-label="Log out"
          >
            <LogOut className="w-6" aria-hidden="true" />
          </button>
        </div>
      </header>
    </div>
  );
}
