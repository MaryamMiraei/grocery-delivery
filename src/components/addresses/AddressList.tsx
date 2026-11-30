import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteAddress, getAddresses } from "../../api/addressApi";
import AddressCard from "./AddressCard";
import AddressEmpty from "./AddressEmpty";
import type { IAddress } from "../../types/address";
import { toast } from "react-toastify";
import { useState } from "react";
import Modal from "../common/Modal";
import DeleteAddressModal from "./DeleteAddressModal";

interface IAddressesListProps {
  onEdit: (address: IAddress) => void;
}

const AddressesList = ({ onEdit }: IAddressesListProps) => {
  const [addressToDelete, setAddressToDelete] = useState<string | null>(null);
  const {
    data: addresses = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
  });
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: deleteAddress,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["addresses"],
      });

      toast.success("Address deleted successfully!");
    },

    onError: () => {
      toast.error("Failed to delete address!");
    },
  });

  if (isLoading) {
    return (
      <div className="py-10 text-center text-slate-500">
        Loading addresses...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center text-red-500">
        Failed to load addresses. Please try again.
      </div>
    );
  }

  return (
    <section className="space-y-5 p-5">
      {addresses.length > 0 ? (
        <div className="flex flex-col gap-3 max-w-2xl">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={onEdit}
              onDelete={() => setAddressToDelete(address.id)}
            />
          ))}
        </div>
      ) : (
        <AddressEmpty />
      )}
      {addressToDelete && (
        <DeleteAddressModal
          close={() => setAddressToDelete(null)}
          isLoading={deleteMutation.isPending}
          onConfirm={() => {
            deleteMutation.mutate(addressToDelete, {
              onSuccess: () => setAddressToDelete(null),
            });
          }}
        />
      )}
    </section>
  );
};

export default AddressesList;
