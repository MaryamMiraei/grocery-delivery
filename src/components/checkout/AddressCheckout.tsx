import { useEffect } from "react";
import { MapPin, Plus, ChevronRight } from "lucide-react";
import { Link } from "react-router";

import FormArea from "../common/FormArea";
import Input from "../common/Input";
import Button from "../common/Button";

interface IAddress {
  id: string;
  label: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

interface IAddressStepProps {
  addresses: IAddress[];
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
  onNext: () => void;
}

const AddressCheckout = ({
  addresses,
  selectedAddressId,
  onSelectAddress,
  onNext,
}: IAddressStepProps) => {
  // Select default address or the first address
  useEffect(() => {
    if (addresses.length === 0 || selectedAddressId) return;

    const defaultAddress = addresses.find((address) => address.isDefault);

    onSelectAddress(defaultAddress?.id ?? addresses[0].id);
  }, [addresses, selectedAddressId, onSelectAddress]);

  return (
    <FormArea>
      {/* Header */}
      <div className="mb-6 flex items-center gap-2">
        <MapPin size={22} />
        <h2 className="text-lg font-semibold">Delivery Address</h2>
      </div>

      <h3 className="mb-4 text-sm font-semibold">Saved Addresses</h3>

      {/* Address List */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {addresses.map((address) => {
          const isSelected = selectedAddressId === address.id;

          return (
            <div
              key={address.id}
              onClick={() => onSelectAddress(address.id)}
              className={`
                cursor-pointer rounded-xl border p-4
                transition-colors duration-200
                ${
                  isSelected
                    ? "border-[#193426] bg-[#faf8f3]"
                    : "border-gray-200 bg-white"
                }
              `}
            >
              <div className="flex items-center justify-start gap-2">
                <MapPin size={16} />

                <span className="text-sm font-semibold">{address.label}</span>

                {address.isDefault && (
                  <span className="ml-auto text-[10px] font-medium text-orange-500">
                    DEFAULT
                  </span>
                )}

                <Input
                  type="radio"
                  name="deliveryAddress"
                  id={`address-${address.id}`}
                  value={address.id}
                  checked={isSelected}
                  onChange={() => onSelectAddress(address.id)}
                  className="hidden"
                />
              </div>

              <div className="mt-2 pl-6">
                <p className="text-sm text-gray-700">{address.address}</p>

                <p className="text-xs text-gray-500">
                  {address.city}, {address.state} {address.zip}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Address */}
      <Link to="/address">
        <Button
          type="button"
          variant="secondary"
          fullWidth
          className="mt-6 flex items-center justify-center gap-2"
          icon={<Plus size={18} />}
        >
          Add New Address
        </Button>
      </Link>

      {/* Continue */}
      <Button
        type="button"
        onClick={onNext}
        disabled={!selectedAddressId || addresses.length === 0}
        className="mt-6 flex items-center gap-3"
      >
        <div className="flex gap-2">
          Continue to Payment
          <ChevronRight size={18} />
        </div>
      </Button>
    </FormArea>
  );
};

export default AddressCheckout;
