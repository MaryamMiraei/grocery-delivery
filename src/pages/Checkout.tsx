import { useNavigate } from "react-router";
import Title from "../components/common/Title";
import Button from "../components/common/Button";
import { ArrowLeft } from "lucide-react";

import OrderSummary from "../components/checkout/OrderSummary";
import StepCheckout from "../components/checkout/StepCheckout";

const Checkout = () => {
  const navigate = useNavigate();
  const handleGoBack = () => {
    navigate(-1);
  };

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
        <section className="grow">
          <StepCheckout />
        </section>
        <section className="grow max-w-2xs">
          <OrderSummary />
        </section>
      </main>
    </div>
  );
};

export default Checkout;
