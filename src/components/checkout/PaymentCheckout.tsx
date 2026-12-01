import { CreditCard, ChevronRight } from "lucide-react";
import Input from "../common/Input";
import Button from "../common/Button";
import FormArea from "../common/FormArea";

type TPaymentMethod = "card" | "cash";

interface IPaymentStepProps {
  selectedPaymentMethod: TPaymentMethod | null;
  onSelectPaymentMethod: (method: TPaymentMethod) => void;
  onNext: () => void;
}

const paymentMethods = [
  {
    id: "card" as const,
    title: "Credit / Debit Card",
    description: "Pay securely with your card",
  },
  {
    id: "cash" as const,
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
];

const PaymentCheckout = ({
  selectedPaymentMethod,
  onSelectPaymentMethod,
  onNext,
}: IPaymentStepProps) => {
  return (
    <FormArea>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2">
          <CreditCard size={21} className="text-[#193426]" />
          <h2 className="text-base font-bold text-slate-800">Payment Method</h2>
        </div>

        {/* Payment Methods */}
        <div className="space-y-3">
          {paymentMethods.map((method) => {
            const isSelected = selectedPaymentMethod === method.id;

            return (
              <div
                key={method.id}
                onClick={() => onSelectPaymentMethod(method.id)}
                className={` cursor-pointer rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? "border-[#193426] bg-[#faf8f1]"
                    : "border-slate-200 bg-white hover:border-slate-400"
                }`}
              >
                <Input
                  type="radio"
                  name="paymentMethod"
                  id={`payment-${method.id}`}
                  value={method.id}
                  checked={isSelected}
                  onChange={() => onSelectPaymentMethod(method.id)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-blue-600 hidden"
                />

                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold text-slate-800">
                    {method.title}
                  </p>

                  <p className="text-xs text-slate-500">{method.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Review Button */}
        <Button
          type="button"
          onClick={onNext}
          disabled={!selectedPaymentMethod}
          className="flex items-center gap-2"
        >
          <div className="flex gap-2">
            Review Order
            <ChevronRight size={18} />
          </div>
        </Button>
      </div>
    </FormArea>
  );
};

export default PaymentCheckout;
