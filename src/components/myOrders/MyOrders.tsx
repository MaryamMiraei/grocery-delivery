import { useState } from "react";

import AllOrdersTab from "./AllOrdersTab";
import PlacedOrdersTab from "./PlacedOrdersTab";
import OutForDeliveryTab from "./OutForDeliveryTab";
import DeliveredOrdersTab from "./DeliveredOrdersTab";
import Button from "../common/Button";

const tabs = [
  {
    label: "All Orders",
    component: AllOrdersTab,
  },
  {
    label: "Placed",
    component: PlacedOrdersTab,
  },
  {
    label: "Out for Delivery",
    component: OutForDeliveryTab,
  },
  {
    label: "Delivered",
    component: DeliveredOrdersTab,
  },
] as const;

type TTab = (typeof tabs)[number]["label"];

const MyOrders = () => {
  const [activeTab, setActiveTab] = useState<TTab>("All Orders");

  const ActiveTab =
    tabs.find((tab) => tab.label === activeTab)?.component ?? AllOrdersTab;

  return (
    <section className="w-full space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Orders</h1>
        <p className="mt-2 text-sm text-gray-500">
          Track and manage your orders
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-6 overflow-x-auto">
        {tabs.map((tab) => (
          <Button
            key={tab.label}
            type="button"
            onClick={() => setActiveTab(tab.label)}
            variant={activeTab === tab.label ? "primary": "secondary"}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div>
        <ActiveTab />
      </div>
    </section>
  );
};

export default MyOrders;
