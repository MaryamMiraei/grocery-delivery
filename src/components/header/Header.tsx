import { useState } from "react";
import { useMyCardStore } from "../../store/myCardStore";

import HeaderLogo from "./HeaderLogo";
import DesktopNavigation from "./DesktopNavigation";
import SearchBox from "./SearchBox";
import CartButton from "./CartButton";
import AuthButton from "./AuthButton";
import MobileMenu from "./MobileMenu";
import MobileMenuToggle from "./MobileMenuToggle";
import MyCard from "./MyCard";
import { useAuthStore } from "../../store/authStore";
import { useNavigate } from "react-router";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const items = useMyCardStore((state) => state.items);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const totalItemBuy = items.reduce((total, item) => total + item.quantity, 0);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed z-50 w-full border-b border-gray-200 bg-[#f8f8f7]">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between gap-5 px-3 lg:px-8">
        <HeaderLogo />

        <DesktopNavigation />

        <div className="flex grow items-center justify-end gap-6">
          <SearchBox />

          <CartButton
            totalItems={totalItemBuy}
            onClick={() => setIsCartOpen(true)}
          />

          <AuthButton isAuthenticated={isAuthenticated} onLogout={logout} />

          <MobileMenuToggle
            isOpen={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          />

          <MobileMenu
            isOpen={isMenuOpen}
            isAuthenticated={isAuthenticated}
            onClose={closeMenu}
            onLogout={handleLogout}
          />
        </div>
      </div>

       <MyCard onClose={() => setIsCartOpen(false)} isOpen={isCartOpen}/>
    </header>
  );
};

export default Header;
