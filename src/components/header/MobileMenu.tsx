import { Link } from "react-router";
import { ShoppingCart, User, LogIn } from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import UserMenu from "./UserMenu";

interface IMobileMenuProps {
  isOpen: boolean;
  isAuthenticated: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const MobileMenu = ({
  isOpen,
  isAuthenticated,
  onClose,
  onLogout,
}: IMobileMenuProps) => {
  const user = useAuthStore((state) => state.user);

  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40 md:hidden"
      />

      <div className="fixed right-3 top-[72px] z-50 max-h-[calc(100dvh-88px)] w-[calc(100vw-24px)] max-w-80 overflow-y-auto rounded-xl border border-gray-200 bg-white p-3 shadow-2xl lg:hidden">
        {isAuthenticated ? (
          <UserMenu
            name={user?.name}
            email={user?.email}
            onLogout={onLogout}
            onItemClick={onClose}
            isMobile
          />
        ) : (
          <div className="space-y-2">
            <Link
              to="/login"
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <LogIn size={18} />
              <span>Login</span>
            </Link>

            <Link
              to="/signup"
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg bg-[#123c2e] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5944]"
            >
              <User size={18} />
              <span>Sign Up</span>
            </Link>
          </div>
        )}

        <div className="mt-2 border-t border-gray-100 pt-2">
          <Link
            to="/cart"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
          >
            <ShoppingCart size={18} />
            <span>Shopping Cart</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
