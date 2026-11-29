import { Plus } from "lucide-react";
import Button from "../components/common/Button";
import AddressEmpty from "../components/addresses/AddressEmpty";
import { useState } from "react";
import AddressModalForm from "../components/addresses/AddressModalForm";
import AddressesList from "../components/addresses/AddressList";

const Addresses = () => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">My Addresses</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your delivery addresses.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)} icon={<Plus />}>
          Add address
        </Button>
      </div>
      {modalOpen && <AddressModalForm close={() => setModalOpen(false)} />}
      <main>
        <AddressesList />
      </main>
    </div>
  );
};

export default Addresses;
