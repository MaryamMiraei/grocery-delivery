import { Link } from "react-router";
import { menuItems } from "../../data/menuItems";

interface IUserMenuProps {
  name?: string;
  email?: string;
  onLogout: () => void;
  onItemClick?: () => void;
  isMobile?: boolean;
}

const UserMenu = ({
  name,
  email,
  onLogout,
  onItemClick,
  isMobile = false,
}: IUserMenuProps) => {
  return (
    <div
      className={`rounded-xl border border-gray-100 bg-white py-2 shadow-xl ${
        isMobile ? "w-full" : "w-60"
      }`}
    >
      {/* User Information */}
      <div className="border-b border-gray-100 px-4 py-3">
        <p className="font-semibold text-[#123c2e]">{name || "User"}</p>

        <p className="mt-1 truncate text-xs text-gray-500">{email || ""}</p>
      </div>

      {/* Menu Items */}
      <nav className="py-1">
        {menuItems.map((item) => {
          const Icon = item.icon;

          if (item.type === "logout") {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onItemClick?.();
                  onLogout();
                }}
                className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm text-red-600 transition hover:bg-red-50"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              onClick={onItemClick}
              className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default UserMenu;
