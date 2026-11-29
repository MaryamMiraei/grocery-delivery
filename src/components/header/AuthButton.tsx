import { useState } from "react";
import { ChevronDown, UserRound } from "lucide-react";
import { Link } from "react-router";

import { useAuthStore } from "../../store/authStore";
import UserMenu from "./UserMenu";

interface IAuthButtonProps {
  isAuthenticated: boolean;
  onLogout: () => void;
}

const AuthButton = ({ isAuthenticated, onLogout }: IAuthButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const user = useAuthStore((state) => state.user);

  const getInitials = (name?: string) => {
    if (!name) return "U";

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  };

  if (!isAuthenticated) {
    return (
      <Link
        to="/login"
        className="hidden items-center gap-2 rounded-full bg-[#123c2e] px-5 py-2.5 text-white lg:flex"
      >
        <UserRound size={16} />
        Sign In
      </Link>
    );
  }

  return (
    <div className="relative hidden lg:block">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full bg-[#123c2e] py-1.5 pl-1.5 pr-3 text-white transition hover:bg-[#194b39]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-bold">
          {getInitials(user?.name)}
        </span>

        <span className="max-w-24 truncate text-sm font-medium">
          {user?.name}
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute right-0 top-full z-50 mt-3">
            <UserMenu
              name={user?.name}
              email={user?.email}
              onLogout={onLogout}
              onItemClick={() => setIsOpen(false)}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default AuthButton;
