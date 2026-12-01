import {
  ShoppingBag,
  BadgeCheck,
  UserRound,
  PackageCheck,
  Truck,
  House,
  Clock,
} from "lucide-react";

import FormArea from "../common/FormArea";
import type { IOrder } from "../../api/orderApi";

interface IDeliveryProgressCardProps {
  order: IOrder;
}

const deliverySteps = [
  { status: "Placed", icon: ShoppingBag },
  { status: "Confirmed", icon: BadgeCheck },
  { status: "Assigned", icon: UserRound },
  { status: "Packed", icon: PackageCheck },
  { status: "Out for Delivery", icon: Truck },
  { status: "Delivered", icon: House },
];

const DeliveryProgressCard = ({ order }: IDeliveryProgressCardProps) => {
  const currentStepIndex = deliverySteps.findIndex(
    (step) => step.status.toLowerCase() === order.status.toLowerCase(),
  );

  return (
    <FormArea title="">
      <div className="flex items-center gap-2 font-semibold text-gray-800 pb-3">
        <Clock size={18} />
        <span>Delivery Progress</span>
      </div>
      <div className="space-y-6">
        {deliverySteps.map((step, index) => {
          const isCompleted =
            currentStepIndex !== -1 && index <= currentStepIndex;

          const history = order.statusHistory.find(
            (item) => item.status.toLowerCase() === step.status.toLowerCase(),
          );

          const StepIcon = step.icon;

          return (
            <div key={step.status} className="flex gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isCompleted
                    ? "bg-app-green-lighter text-app-cream"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <StepIcon size={20} />
              </div>

              <div className="flex-1">
                <p
                  className={`font-semibold ${
                    isCompleted ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {step.status}
                </p>

                {history && (
                  <>
                    {history.note && (
                      <p className="text-sm text-gray-500">{history.note}</p>
                    )}

                    <p className="text-xs text-gray-400">
                      {new Date(history.timestamp).toLocaleString()}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </FormArea>
  );
};

export default DeliveryProgressCard;
