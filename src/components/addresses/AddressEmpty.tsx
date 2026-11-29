const AddressEmpty = () => {
  return (
    <div className="text-center py-16">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-map-pin size-16 text-app-border mx-auto mb-4"
        aria-hidden="true"
      >
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
      <h2 className="text-lg font-semibold text-app-green mb-2">
        No addresses saved
      </h2>
      <p className="text-sm text-app-text-light">
        Add an address for faster checkout
      </p>
    </div>
  );
};

export default AddressEmpty;
