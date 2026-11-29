import { Menu, X } from "lucide-react";

interface IMobileMenuToggleProps {
  isOpen: boolean;
  onClick: () => void;
}

const MobileMenuToggle = ({ isOpen, onClick }: IMobileMenuToggleProps) => {
  return (
    <button
      type="button"
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      onClick={onClick}
      className="lg:hidden"
    >
      {isOpen ? (
        <X size={25} strokeWidth={2} />
      ) : (
        <Menu size={25} strokeWidth={2} />
      )}
    </button>
  );
};

export default MobileMenuToggle;
