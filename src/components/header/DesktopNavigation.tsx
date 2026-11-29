import { NavLink } from "react-router";

const navItems = [
  { title: "Home", path: "/" },
  { title: "Products", path: "/products" },
  { title: "Deals", path: "/deals" },
];

const DesktopNavigation = () => {
  return (
    <nav className="hidden items-center gap-8 text-[15px] md:flex">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `transition ${
              isActive
                ? "text-orange-500"
                : "text-[#263d35] hover:text-orange-500"
            }`
          }
        >
          {item.title}
        </NavLink>
      ))}
    </nav>
  );
};

export default DesktopNavigation;
