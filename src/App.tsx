import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import Products from "./pages/Products";
import Deals from "./pages/Deals";
import LoginLayout from "./layouts/LoginLayout";
import Login from "./pages/Login";
import ProductSelected from "./pages/ProductSelected";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Signup from "./pages/Signup";
import Addresses from "./pages/Addresses";
import Orders from "./pages/Orders";
import { ToastContainer } from "react-toastify";
import Checkout from "./pages/Checkout";
import OrdersNumber from "./pages/OrderDetails";
import OrderDetails from "./pages/OrderDetails";
import SearchResults from "./pages/SearchResults";


const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
    },
  },
});

const router = createBrowserRouter([
  {
    Component: MainLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/products",
        Component: Products,
      },
      {
        path: "/products/:id",
        Component: ProductSelected,
      },

      {
        path: "/deals",
        Component: Deals,
      },
      {
        path: "/addresses",
        Component: Addresses,
      },
      {
        path: "/orders",
        Component: Orders,
      },
      {
        path: "/orders/:orderId",
        Component: OrderDetails,
      },
      {
        path: "/checkout",
        Component: Checkout,
      },
      {
        path: "/search",
        Component: SearchResults,
      },
    ],
  },
  {
    Component: LoginLayout,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signup",
        Component: Signup,
      },
    ],
  },
]);

const App = () => {
  return (
    <>
      <QueryClientProvider client={client}>
        <ReactQueryDevtools initialIsOpen={false} />
        <RouterProvider router={router} />
        <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      </QueryClientProvider>
    </>
  );
};

export default App;
