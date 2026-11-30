import { Plus } from "lucide-react";
import Button from "../components/common/Button";
import { useState } from "react";
import AddressModalForm from "../components/addresses/AddressModalForm";
import AddressesList from "../components/addresses/AddressList";
import type { IAddress } from "../types/address";
import Title from "../components/common/Title";

const Addresses = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<IAddress | null>(null);

  const handleEdit = (address: IAddress) => {
    setSelectedAddress(address);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <Title
          title="My Addresses"
          subTitle="Manage your delivery addresses."
        />
        <Button
          onClick={() => {
            setSelectedAddress(null);
            setModalOpen(true);
          }}
          icon={<Plus />}
        >
          Add address
        </Button>
      </div>
      {modalOpen && (
        <AddressModalForm
          address={selectedAddress}
          onClose={() => setModalOpen(false)}
        />
      )}
      <main>
        <AddressesList onEdit={handleEdit} />{" "}
      </main>
    </div>
  );
};

export default Addresses;
