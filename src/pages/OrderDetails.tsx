import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

import { getOrderById } from "../api/orderApi";
import DeliveryProgressCard from "../components/OrderDetails/DeliveryProgressCard";
import DeliveryAddressCard from "../components/OrderDetails/DeliveryAddressCard";
import OrderItemsCard from "../components/OrderDetails/OrderItemsCard";
import OrderMap from "../components/OrderDetails/OrderMap";



const OrderDetails = () => {
  const { orderId } = useParams<{ orderId: string }>();

  const {
    data: order,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderById(orderId!),
    enabled: Boolean(orderId),
  });

  if (isLoading) return <p>Loading order details...</p>;

  if (isError || !order) {
    return <p>Failed to load order details.</p>;
  }

  return (
    <main className="container mx-auto space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold">
          Order #{order.id.slice(-8).toUpperCase()}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Placed on {new Date(order.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="gap-6 lg:col-span-2 grid grid-cols-1 lg:grid-cols-2">
          <div className="space-y-6 ">
            <DeliveryAddressCard order={order} />
            <OrderItemsCard order={order} />
          </div>
          <div>
            <OrderMap order={order} />
          </div>
        </div>
        <div className="space-y-6 ">
          <DeliveryProgressCard order={order} />
        </div>
      </div>
    </main>
  );
};

export default OrderDetails;
