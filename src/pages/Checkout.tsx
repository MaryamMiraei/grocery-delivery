import { useNavigate } from "react-router";
import Title from "../components/common/Title";
import Button from "../components/common/Button";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  MapPin,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import AddressCheckout from "../components/checkout/AddressCheckout";
import PaymentCheckout from "../components/checkout/PaymentCheckout";
import ReviewCheckout from "../components/checkout/ReviewCheckout";
import OrderSummary from "../components/checkout/OrderSummary";

const Checkout = () => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };

  type TStep = 1 | 2 | 3;
  const [step, setStep] = useState<TStep>(1);

  const steps = [
    { id: 1, title: "Address", icon: <MapPin size={16} /> },
    { id: 2, title: "Payment", icon: <WalletCards size={16} /> },
    { id: 3, title: "Review", icon: <Check size={16} /> },
  ];

  return (
    <div>
      <Button
        onClick={handleGoBack}
        icon={<ArrowLeft size={16} />}
        variant="secondary"
        className="mb-4"
      >
        Back
      </Button>
      <Title title="Checkout" subTitle="Checkout your card" />
      <main className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-5 my-5">
        <section>
          <div className="flex gap-5">
            {steps.map((item) => (
              <Button
                icon={item.icon}
                key={item.id}
                onClick={() => setStep(item.id as TStep)}
                variant={step >= item.id ? "primary" : "secondary"}
              >
                <div className="flex gap-2 items-center">
                  {item.title} <ChevronRight size={16} />
                </div>
              </Button>
            ))}
          </div>
          <div className="py-6">
            {step === 1 && <AddressCheckout />}

            {step === 2 && <PaymentCheckout />}

            {step === 3 && <ReviewCheckout />}
          </div>
        </section>
        <section className="grow max-w-xs">
          <OrderSummary />
        </section>
      </main>
    </div>
  );
};

export default Checkout;
