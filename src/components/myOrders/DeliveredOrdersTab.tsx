import { useQuery } from "@tanstack/react-query";

import { getOrders } from "../../api/orderApi";
import OrdersList from "./OrdersList";

const DeliveredTab = () => {
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders", "Delivered"],
    queryFn: () => getOrders("Delivered"),
  });

  return <OrdersList orders={orders} isLoading={isLoading} isError={isError} />;
};

export default DeliveredTab;
