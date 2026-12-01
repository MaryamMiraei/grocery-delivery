import FormArea from "../common/FormArea";
import type { IOrder } from "../../api/orderApi";

interface IOrderItemsCardProps {
  order: IOrder;
}

const OrderItemsCard = ({ order }: IOrderItemsCardProps) => {
  return (
    <FormArea title={`Items (${order.items.length})`}>
      <div className="space-y-4 border-b pb-3 border-app-border">
        {order.items.map((item, index) => (
          <div
            key={`${item.product}-${index}`}
            className="flex items-center gap-4 border-b border-gray-200 pb-4 last:border-0 last:pb-0"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-14 w-14 rounded-lg object-cover"
            />

            <div className="flex-1">
              <p className="font-medium">{item.name}</p>

              <p className="text-sm text-gray-500">
                {item.unit} × {item.quantity}
              </p>
            </div>

            <p className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
      <div className="space-y-3 text-sm pt-3">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${order.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery</span>
          <span>
            {order.deliveryFee === 0
              ? "Free"
              : `$${order.deliveryFee.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>${order.tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between border-t border-gray-200 pt-3 font-bold">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>
    </FormArea>
  );
};

export default OrderItemsCard;
