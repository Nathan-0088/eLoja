import { useEffect, useState } from "react";
import Card from "../../Components/Card";
import { load } from "../../services/endpoints/produtos";
import type { Produto } from "../../types/product";

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    async function getData() {
      const response = await load();
      setProdutos(response);
    }

    getData();
  }, []);

  return (
    <div className="w-full max-w-7xl mx-auto mb-3">
      <h1 className="font-bold text-center text-2xl mt-4 mb-8">Produtos em alta</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 px-3">
        {produtos.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
