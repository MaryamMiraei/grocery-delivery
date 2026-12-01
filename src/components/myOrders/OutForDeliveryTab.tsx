import { useQuery } from "@tanstack/react-query";

import { getOrders } from "../../api/orderApi";
import OrdersList from "./OrdersList";

const OutForDeliveryTab = () => {
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders", "Out for Delivery"],
    queryFn: () => getOrders("Out for Delivery"),
  });

  return <OrdersList orders={orders} isLoading={isLoading} isError={isError} />;
};

export default OutForDeliveryTab;
