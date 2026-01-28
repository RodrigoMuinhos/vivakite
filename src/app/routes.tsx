import { createBrowserRouter } from "react-router";
import { Home } from "./components/Home";
import { Produtos } from "./components/Produtos";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/productos",
    element: <Produtos />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
