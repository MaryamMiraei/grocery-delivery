import { useMyCardStore } from "../../store/myCardStore";
import FormArea from "../common/FormArea";

const TAX_RATE = 0.08;
const DELIVERY_COST = 0;

const OrderSummary = () => {
  const items = useMyCardStore((state) => state.items);
  const subtotal = useMyCardStore((state) => state.getTotalPrice());

  // Total quantity of products
  const itemsCount = items.reduce((total, item) => total + item.quantity, 0);

  // Calculate tax
  const tax = subtotal * TAX_RATE;

  // Calculate final price
  const total = subtotal + DELIVERY_COST + tax;

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  return (
    <FormArea className="mt-0 md:mt-14">
      <h3 className="mb-5 font-semibold text-gray-900">Order Summary</h3>

      <div className="space-y-3 text-sm">
        {/* Subtotal */}
        <div className="flex justify-between">
          <span className="text-gray-500">Subtotal ({itemsCount} items)</span>

          <span className="font-medium text-gray-900">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Delivery */}
        <div className="flex justify-between">
          <span className="text-gray-500">Delivery</span>

          <span className="font-medium text-green-500">
            {DELIVERY_COST === 0 ? "Free" : formatPrice(DELIVERY_COST)}
          </span>
        </div>

        {/* Tax */}
        <div className="flex justify-between">
          <span className="text-gray-500">Tax</span>

          <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-4 border-t border-gray-200" />

      {/* Total */}
      <div className="flex justify-between font-semibold text-gray-900">
        <span>Total</span>

        <span className="text-base">{formatPrice(total)}</span>
      </div>
    </FormArea>
  );
};

export default OrderSummary;
