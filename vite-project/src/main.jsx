import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./component/Layout.jsx";
import Middle from "./component/Middle.jsx";
import Error from "./component/error.jsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "", // ✅ No leading slash
        element: <Middle category="general" />,
      },
      {
        path: "entertainment",
        element: <Middle category="entertainment" />,
      },
      {
        path: "business", // ✅ Lowercase for consistency
        element: <Middle category="business" />,
      },
      {
        path: "health",
        element: <Middle category="health" />,
      },
      {
        path: "science",
        element: <Middle category="science" />,
      },
      {
        path: "technology",
        element: <Middle category="technology" />,
      },
      {
        path: "sports",
        element: <Middle category="sports" />,
      },
      {
        path: "*",
        element: <Error/>,
      },

    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
