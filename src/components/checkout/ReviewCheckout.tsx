import { Check, Truck } from "lucide-react";

import Button from "../common/Button";
import FormArea from "../common/FormArea";
import { useMyCardStore } from "../../store/myCardStore";

// Address Type
interface IAddress {
  id: string;
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
}

// Props
interface IReviewStepProps {
  selectedAddress: IAddress | null;
  onPlaceOrder: () => void;
  isSubmitting: boolean;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

const ReviewCheckout = ({
  selectedAddress,
  onPlaceOrder,
  isSubmitting,
}: IReviewStepProps) => {
  // Cart Store
  const items = useMyCardStore((state) => state.items);
  const getTotalPrice = useMyCardStore((state) => state.getTotalPrice);

  const total = getTotalPrice();

  return (
    <FormArea>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2">
          <Check size={21} className="text-[#193426]" />

          <h2 className="text-base font-bold text-slate-800">
            Review Your Order
          </h2>
        </div>

        {/* Delivery Address */}
        <div className="rounded-xl bg-[#faf8f1] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Truck size={18} className="text-[#193426]" />

            <h3 className="text-sm font-bold text-slate-800">
              Delivery Address
            </h3>
          </div>

          {selectedAddress ? (
            <div className="space-y-1 text-sm leading-6 text-slate-500 flex gap-2">
              <p className="font-semibold text-slate-700">
                {selectedAddress.label}
              </p>

              <p>
                {selectedAddress.city},{selectedAddress.state},
                {selectedAddress.address}
                , {selectedAddress.zip}
              </p>
            </div>
          ) : (
            <p className="text-sm text-red-500">
              No delivery address selected.
            </p>
          )}
        </div>

        {/* Cart Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 px-2"
            >
              <div className="flex gap-2 items-center">
                <div className="size-10">
                  <img src={item.image} alt={item.name} />
                </div>
                <p className="text-sm font-medium text-slate-800">
                  {item.name}
                </p>

                <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
              </div>

              <p className="shrink-0 text-sm font-bold text-slate-800">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>

        {/* Place Order */}
        <Button
          type="button"
          onClick={onPlaceOrder}
          disabled={!selectedAddress || items.length === 0 || isSubmitting}
          className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Placing Order..."
            : `Place Order — ${formatPrice(total)}`}
        </Button>
      </div>
    </FormArea>
  );
};

export default ReviewCheckout;
