import { MapPin, Pencil, Trash2 } from "lucide-react";
import type { IAddress } from "../../types/address";
import FormArea from "../common/FormArea";

interface IAddressCardProps {
  address: IAddress;
  onEdit?: (address: IAddress) => void;
  onDelete?: (id: string) => void;
}

const AddressCard = ({ address, onEdit, onDelete }: IAddressCardProps) => {
  return (
    <FormArea className="flex items-center justify-between gap-4 ">
      {/* Address Information */}
      <div className="flex min-w-0 items-start gap-4">
        {/* Location Icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f8f6f1]">
          <MapPin size={20} className="text-[#123c2e]" />
        </div>

        {/* Address Details */}
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-800">
              {address.label}
            </h3>

            {address.isDefault && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#123c2e] px-2.5 py-1 text-[10px] font-medium text-white">
                <span>✓</span>
                Default
              </span>
            )}
          </div>

          <p className="break-words text-sm leading-6 text-slate-600">
            {address.address}, {address.city}, {address.state}, {address.zip}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex shrink-0 items-center gap-3">
        {onEdit && (
          <button
            type="button"
            onClick={() => onEdit(address)}
            aria-label="Edit address"
            className="text-slate-500 transition hover:text-[#123c2e]"
          >
            <Pencil size={18} />
          </button>
        )}

        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(address.id)}
            aria-label="Delete address"
            className="text-slate-500 transition hover:text-red-600"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </FormArea>
  );
};

export default AddressCard;
