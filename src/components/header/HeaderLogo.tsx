import { Bike } from "lucide-react";

const HeaderLogo = () => {
  return (
    <div className="flex items-center gap-2">
      <Bike size={25} strokeWidth={2.5} className="text-[#173d32]" />

      <h1 className="text-lg font-bold tracking-wide text-[#263d35] lg:text-[24px]">
        InstantMart
      </h1>
    </div>
  );
};

export default HeaderLogo;
