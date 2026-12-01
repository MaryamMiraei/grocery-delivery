import { useQuery } from "@tanstack/react-query";

import { getOrders } from "../../api/orderApi";
import OrdersList from "./OrdersList";

const PlacedOrdersTab = () => {
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders", "Placed"],
    queryFn: () => getOrders("Placed"),
  });

  return <OrdersList orders={orders} isLoading={isLoading} isError={isError} />;
};

export default PlacedOrdersTab;
