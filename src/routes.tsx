import { createBrowserRouter } from "react-router";

import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Layout from "./Layout";
import Details from "./Pages/Details";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/detalhes/:id",
        element: <Details />,
      },
    ],
  },
]);
