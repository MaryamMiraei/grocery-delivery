import { CalendarDays, ChevronRight } from "lucide-react";
import { Link } from "react-router";

import type { IOrder } from "../../api/orderApi";

interface IOrderCardProps {
  order: IOrder;
}

const OrderCard = ({ order }: IOrderCardProps) => {
  const orderNumber = order.id.slice(0, 8).toUpperCase();

  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const statusStyles: Record<string, string> = {
    Placed: "bg-blue-100 text-blue-700",
    "Out for Delivery": "bg-amber-100 text-amber-700",
    Delivered: "bg-green-100 text-green-700",
  };

  const statusStyle = statusStyles[order.status] ?? "bg-gray-100 text-gray-600";

  return (
    <Link
      to={`/orders/${order.id}`}
      className="block rounded-2xl bg-white p-4 transition-shadow hover:shadow-md sm:p-5"
    >
      {/* Order Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">
            Order #{orderNumber}
          </h3>

          <p className="mt-1 flex items-center gap-1.5 text-xs text-gray-500">
            <CalendarDays size={13} />
            {orderDate}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-medium ${statusStyle}`}
          >
            {order.status}
          </span>

          <ChevronRight size={17} className="text-gray-500" />
        </div>
      </div>

      {/* Order Items Images */}
      <div className="mt-3 flex flex-wrap gap-2">
        {order.items.slice(0, 4).map((item, index) => (
          <div
            key={`${item.product}-${index}`}
            className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-gray-200"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Order Footer */}
      <div className="mt-5 flex items-center justify-between">
        <p className="text-xs text-gray-500">
          {order.items.length} {order.items.length === 1 ? "item" : "items"}
        </p>

        <p className="text-sm font-semibold text-gray-900">
          ${order.total.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default OrderCard;
