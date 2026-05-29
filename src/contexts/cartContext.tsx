import { createContext, useState, type ReactNode } from "react";
import type { Produto } from "../types/product";
import toast from "react-hot-toast";

type CartContextData = {
  cart: CartProps[];
  cartAmount: number;
  addCart: (newItem: Produto) => void;
  removeItemCart: (produto: CartProps) => void;
  total: string;
};

type CartProps = {
  id: number;
  title: string;
  description: string;
  price: number;
  cover: string;
  amount: number;
  total: number;
};

type CartProviderProps = {
  children: ReactNode;
};

export const CartContext = createContext({} as CartContextData);

function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartProps[]>([]);
  const [total, setTotal] = useState("");

  function addCart(newItem: Produto) {
    // verificar se já não está no carrinho :
    const index = cart.findIndex((item) => item.id === newItem.id);

    if (index !== -1) {
      // se entrou aqui já está na lista só adicionamos mais um
      let cartlista = cart;

      cartlista[index].amount = cartlista[index].amount + 1;
      cartlista[index].price = cartlista[index].total * cartlista[index].amount;

      setCart(cartlista);
      totalResultCart(cartlista);
      return;
    }

    // se vir pra cá adiciona na lista
    let data = {
      ...newItem,
      amount: 1,
      total: newItem.price,
    };

    setCart((produts) => [...produts, data]);
    totalResultCart([...cart, data]);
    toast.success("Produto adicionado", {
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
  }

  function removeItemCart(product: Produto) {
    const index = cart.findIndex((item) => item.id === product.id);

    if (cart[index].amount > 1) {
      // tira só um
      let cartlista = cart;

      cartlista[index].amount = cartlista[index].amount - 1;
      cartlista[index].price = cartlista[index].total * cartlista[index].amount;

      setCart(cartlista);
      totalResultCart(cartlista);
      return;
    }

    const removeItem = cart.filter((item) => item.id !== product.id);
    setCart(removeItem);
    totalResultCart(removeItem);
    toast.error("Produto Removido!", {
      style: {
        borderRadius: "10px",
        background: "#333",
        color: "#fff",
      },
    });
  }

  function totalResultCart(items: CartProps[]) {
    let myCart = items;
    let result = myCart.reduce((acc, obj) => {
      return acc + obj.price;
    }, 0);

    const formated = result.toLocaleString("pt-Br", {
      style: "currency",
      currency: "BRL",
    });
    setTotal(formated);
  }

  return (
    <CartContext.Provider value={{ cart, cartAmount: cart.length, addCart, total, removeItemCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
