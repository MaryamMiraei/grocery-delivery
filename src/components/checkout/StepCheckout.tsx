import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Check, ChevronRight, MapPin, WalletCards } from "lucide-react";

import Button from "../common/Button";
import AddressCheckout from "./AddressCheckout";
import PaymentCheckout from "./PaymentCheckout";
import ReviewCheckout from "./ReviewCheckout";

import { getAddresses } from "../../api/addressApi";
import { useMyCardStore } from "../../store/myCardStore";
import { createOrder } from "../../api/orderApi";
import { useNavigate } from "react-router";

type TStep = 1 | 2 | 3;
type TPaymentMethod = "card" | "cash";

const StepCheckout = () => {
  // Checkout States
  const [step, setStep] = useState<TStep>(1);

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );

  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<TPaymentMethod | null>("cash");

  // Address Query
  const {
    data: addresses = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
  });

  // Find Selected Address
  const selectedAddress =
    addresses.find((address) => address.id === selectedAddressId) ?? null;

  // Cart Store
  const items = useMyCardStore((state) => state.items);
  const getTotalPrice = useMyCardStore((state) => state.getTotalPrice);
  const clearCart = useMyCardStore((state) => state.clearCart);

  // Checkout Steps
  const steps = [
    { id: 1, title: "Address", icon: <MapPin size={16} /> },
    { id: 2, title: "Payment", icon: <WalletCards size={16} /> },
    { id: 3, title: "Review", icon: <Check size={16} /> },
  ];
  const navigate = useNavigate();
 const createOrderMutation = useMutation({
   mutationFn: createOrder,

   onSuccess: (response, variables) => {
     // Card payment
     if (variables.paymentMethod === "card") {
       if (response.url) {
         window.location.assign(response.url);
       }
       return;
     }
     

     // Cash payment
    if (variables.paymentMethod === "cash") {
      if (response.order) {
        clearCart();
        navigate(`/orders/${response.order.id}`);
      }
    }
   },

   onError: (error) => {
     console.error("Failed to place order:", error);
   },
 });
  // Place Order
  const handlePlaceOrder = () => {
    if (!selectedAddress || !selectedPaymentMethod || items.length === 0) {
      return;
    }
    const orderData = {
      items: items.map((item) => ({
        product: item.id,
        quantity: item.quantity,
      })),
      paymentMethod: selectedPaymentMethod,
      shippingAddress: selectedAddress,
    };

    createOrderMutation.mutate(orderData);
  };

  if (isLoading) {
    return <p>Loading addresses...</p>;
  }

  if (isError) {
    return <p>Failed to load addresses.</p>;
  }

  return (
    <>
      {/* Checkout Steps */}
      <div className="flex gap-5">
        {steps.map((item) => (
          <Button
            key={item.id}
            icon={item.icon}
            onClick={() => setStep(item.id as TStep)}
            variant={step >= item.id ? "primary" : "secondary"}
          >
            <div className="flex items-center gap-2">
              {item.title}
              <ChevronRight size={16} />
            </div>
          </Button>
        ))}
      </div>

      {/* Checkout Content */}
      <div className="max-w-2xl py-6">
        {step === 1 && (
          <AddressCheckout
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={setSelectedAddressId}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <PaymentCheckout
            selectedPaymentMethod={selectedPaymentMethod}
            onSelectPaymentMethod={setSelectedPaymentMethod}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <ReviewCheckout
            selectedAddress={selectedAddress}
            onPlaceOrder={handlePlaceOrder}
            isSubmitting={createOrderMutation.isPending}
          />
        )}
      </div>
    </>
  );
};

export default StepCheckout;
