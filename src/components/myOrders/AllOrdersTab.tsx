import { useQuery } from "@tanstack/react-query";

import { getOrders } from "../../api/orderApi";
import OrdersList from "./OrdersList";

const AllOrdersTab = () => {
  const {
    data: orders = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orders", "all"],
    queryFn: () => getOrders(),
  });

  return <OrdersList orders={orders} isLoading={isLoading} isError={isError} />;
};

export default AllOrdersTab;
