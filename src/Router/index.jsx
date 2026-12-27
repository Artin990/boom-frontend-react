import { createBrowserRouter } from "react-router-dom";
import Layout from "../Layout";
import Home from "../Pages/Home";
import Auth from "../Pages/Auth";
import Login from "../Pages/Auth/Login";
import Signup from "../Pages/Auth/Signup";
import Products from "../Pages/Products";
import ProductDetails from "../Pages/ProductDetails";
import NotFound from "../Pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "products",
        element: <Products />,
      },

      {
        path: "product-details/:id/:name",
        element: <ProductDetails />,
      },
    ],
  },
  {
    path: "/auth",
    element: <Auth />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
],
  { basename: import.meta.env.BASE_URL }
);

export default router;
