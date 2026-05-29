import { useContext } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router";
import { CartContext } from "../../contexts/cartContext";

export default function Header() {
  const { cartAmount } = useContext(CartContext);

  return (
    <header className="flex w-full bg-slate-600">
      <nav className="flex justify-between w-full px-7 mx-auto h-12 max-w-7xl items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-white transition-all hover:opacity-70 hover:scale-95"
        >
          Home
        </Link>

        <Link to="/cart" className="relative transition-all hover:opacity-70 hover:scale-95">
          <FiShoppingCart size={20} color="#fff" />

          {cartAmount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-500 w-4 h-4 rounded-full text-white text-xs flex items-center justify-center ">
              {cartAmount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}
