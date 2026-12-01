import { PackageSearch } from "lucide-react";

import type { IOrder } from "../../api/orderApi";
import OrderCard from "./OrderCard";

interface IOrdersListProps {
  orders: IOrder[];
  isLoading: boolean;
  isError: boolean;
}

const OrdersList = ({ orders, isLoading, isError }: IOrdersListProps) => {
  if (isLoading) {
    return (
      <div className="py-12 text-center text-sm text-gray-500">
        Loading orders...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-12 text-center text-sm text-red-500">
        Failed to load orders. Please try again.
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <PackageSearch size={42} className="text-gray-300" />

        <h3 className="mt-4 font-semibold text-gray-700">No orders found</h3>

        <p className="mt-2 text-sm text-gray-500">
          Your orders will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-2xl">
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrdersList;
