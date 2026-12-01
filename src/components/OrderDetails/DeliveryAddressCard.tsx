import { MapPin } from "lucide-react";

import FormArea from "../common/FormArea";
import type { IOrder } from "../../api/orderApi";

interface IDeliveryAddressCardProps {
  order: IOrder;
}

const DeliveryAddressCard = ({ order }: IDeliveryAddressCardProps) => {
  const { shippingAddress } = order;

  return (
    <FormArea>
      <div className="space-y-2 text-sm text-gray-500">
        <div className="flex items-center gap-2 font-semibold text-gray-800">
          <MapPin size={18} />
          <span>Delivery Address</span>
        </div>

        <p>{shippingAddress.label}</p>
        <p>
          {shippingAddress.city}, {shippingAddress.state},{" "}
          {shippingAddress.address}, {shippingAddress.zip}
        </p>
      </div>
    </FormArea>
  );
};

export default DeliveryAddressCard;
