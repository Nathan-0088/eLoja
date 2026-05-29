import { useContext } from "react";
import { CartContext } from "../../contexts/cartContext";
import { Link } from "react-router";

export default function Car() {
  const { cart, total, addCart, removeItemCart } = useContext(CartContext);

  return (
    <div>
      {cart.length === 0 ? (
        <div className="flex flex-col items-center ">
          <h1 className="text-3xl font-bold text-center">O seu carinho está vazio...</h1>

          <p className="text-center text-lg">Adicione produtos</p>

          <Link
            to="/"
            className="text-center bg-slate-500 px-3 py-2 text-lg rounded-md mt-2 text-white font-bold cursor-pointer transition-all hover:scale-95 hover:opacity-80"
          >
            Home
          </Link>
        </div>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b-2 border-zinc-300"
            >
              <img src={item.cover} className="w-28" />

              <p className="font-bold">Preço: R$ {item.total}</p>

              <div className="flex gap-3">
                <button
                  className="px-2 bg-gray-600 rounded-md cursor-pointer transition-all hover:opacity-70 hover:scale-95"
                  onClick={() => addCart(item)}
                >
                  +
                </button>
                <span>{item.amount}</span>
                <button
                  className="px-2 bg-gray-600 rounded-md cursor-pointer transition-all hover:opacity-70 hover:scale-95"
                  onClick={() => removeItemCart(item)}
                >
                  -
                </button>
              </div>

              <div>
                <p className="font-semibold">
                  SubTotal :
                  {item.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>
              </div>
            </div>
          ))}

          <h2 className="font-bold text-lg my-2">Total: {total}</h2>
        </div>
      )}
    </div>
  );
}
