import { BsCartPlus } from "react-icons/bs";
import type { Produto } from "../../types/product";
import { useContext } from "react";
import { CartContext } from "../../contexts/cartContext";

import { useNavigate } from "react-router";

type PropsItem = {
  item: Produto;
};

export default function Card({ item }: PropsItem) {
  const { addCart } = useContext(CartContext);

  const navigate = useNavigate();

  function handleAddCart(produto: Produto) {
    addCart(produto);
  }

  function handleNavigate(id: Number) {
    navigate(`/detalhes/${id}`);
  }

  return (
    <article className="w-full border-2 border-gray-400 rounded-2xl bg-gray-200 p-4">
      <img
        className="max-h-72 w-full rounded-2xl mb-2 object-contain  transition-all hover:scale-95 hover:opacity-85 cursor-pointer"
        src={item.cover}
        onClick={() => handleNavigate(item.id)}
      />

      <p className="text-center text-lg font-bold py-1 max-h-52">{item.title}</p>

      <div className="flex items-center justify-center gap-3 px-4 mb-1 ">
        <strong className="text-lg">R$ {item.price}</strong>

        <button
          className="bg-zinc-800 p-1 rounded-md cursor-pointer transition-all hover:opacity-70 hover:scale-95"
          onClick={() => handleAddCart(item)}
        >
          <BsCartPlus size={20} color="#fff" />
        </button>
      </div>
    </article>
  );
}
