import { ShoppingCart } from "lucide-react";

interface ICartButtonProps {
  totalItems: number;
  onClick: () => void;
}

const CartButton = ({ totalItems, onClick }: ICartButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Shopping cart, ${totalItems} items`}
      className="relative transition hover:scale-110"
    >
      <ShoppingCart size={24} strokeWidth={2} className="text-[#263d35]" />

      {totalItems > 0 && (
        <span className="absolute left-4 -top-1 flex size-4 items-center justify-center rounded-full bg-app-orange-dark text-[11px] text-white">
          {totalItems}
        </span>
      )}
    </button>
  );
};

export default CartButton;
