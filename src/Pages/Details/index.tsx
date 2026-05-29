import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { BsCartPlus } from "react-icons/bs";

import type { Produto } from "../../types/product";
import api from "../../services/api";
import { CartContext } from "../../contexts/cartContext";

export default function Details() {
  const { id } = useParams();
  const { addCart } = useContext(CartContext);

  const [detalhes, setDetalhes] = useState<Produto>();

  useEffect(() => {
    async function loadProdut() {
      const response = await api.get(`/products/${id}`);
      setDetalhes(response.data);
    }

    loadProdut();
  }, []);

  return (
    <div className="p-4">
      {detalhes && (
        <div className="grid grid-cols-1 md:grid-cols-2 md:mt-10 max-w-7xl mx-auto bg-gray-200 p-10 rounded-2xl">
          <div className="flex flex-col items-center justify-center">
            <h1 className="text-lg font-bold text-center"> {detalhes.title}</h1>
            <img
              src={detalhes.cover}
              className="max-h-70 object-contain rounded-3xl mt-3  transition-all hover:rotate-2 my-2"
            />
          </div>

          <div className="flex flex-col items-center justify-center">
            <p className="text-center pb-4">{detalhes.description}</p>

            <div className="flex gap-3 items-center justify-center">
              <strong>
                {detalhes.price.toLocaleString("pt-Br", {
                  style: "currency",
                  currency: "BRL",
                })}
              </strong>
              <button
                className="bg-zinc-600 p-1 rounded-md transition-all hover:scale-95 hover:opacity-70 cursor-pointer"
                onClick={() => addCart(detalhes)}
              >
                <BsCartPlus size={25} color="#fff" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
