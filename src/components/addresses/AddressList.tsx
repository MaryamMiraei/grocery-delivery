import { useQuery } from "@tanstack/react-query";
import { getAddresses } from "../../api/addressApi";
import AddressCard from "./AddressCard";
import AddressEmpty from "./AddressEmpty";

const AddressesList = () => {
  const {
    data: addresses = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["addresses"],
    queryFn: getAddresses,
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
    <section className="space-y-5">
      {addresses.length > 0 ? (
        <div className="flex flex-col gap-3">
          {addresses.map((address) => (
            <AddressCard key={address.id} address={address} />
          ))}
        </div>
        
      ) : (
        <AddressEmpty />
      )}
    </section>
  );
};

export default AddressesList;
