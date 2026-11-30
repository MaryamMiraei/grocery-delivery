import { AlertTriangle } from "lucide-react";
import Modal from "../common/Modal";
import Button from "../common/Button";

interface IDeleteAddressModalProps {
  close: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

const DeleteAddressModal = ({
  close,
  onConfirm,
  isLoading = false,
}: IDeleteAddressModalProps) => {
  return (
    <Modal
      close={close}
      title="Delete Address"
      description="Please confirm your action."
      maxWeight="max-w-lg"
    >
      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50">
            <AlertTriangle className="text-red-600" size={22} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Are you sure you want to delete this address?
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              This address will be permanently deleted. This action cannot be
              undone.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>

          <Button variant="primary" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? "Deleting..." : "Delete Address"}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteAddressModal;
