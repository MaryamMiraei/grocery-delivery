import { Boxes, LogOut, MapPin, Package, PercentIcon } from "lucide-react";

export const menuItems = [
  {
    label: "My Orders",
    path: "/orders",
    icon: Package,
    type: "link",
  },
  {
    label: "Addresses",
    path: "/addresses",
    icon: MapPin,
    type: "link",
  },
  {
    label: "Products",
    path: "/products",
    icon: Boxes,
    type: "link",
  },
  {
    label: "Deals",
    path: "/deals",
    icon: PercentIcon ,
    type: "link",
  },
  {
    label: "Logout",
    icon: LogOut,
    type: "logout",
  },
] as const;
