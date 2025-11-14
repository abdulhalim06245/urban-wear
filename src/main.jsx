
import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Root/Root';
import Home from './Page/Home/Home';
import About from './Page/About/About';
import Blog from './Page/Blog/Blog';
import Contact from './Page/Contact/Contact';
import Shop from './Page/Shop/Shop';
import SingleProductPage from './Components/Shared/SingleProductPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        index: true,
        element:<Home></Home>
      },
      {
        path:"/About",
        element:<About></About>
      },
      {
        path:"/Blog",
        element:<Blog></Blog>
      },
      {
        path:"/Contact",
        element:<Contact></Contact>
      },
      {
        path:"/Shop",
        element:<Shop></Shop>
      },
      {
        path:"/Shop/:id",
        element:<SingleProductPage></SingleProductPage>
      },
    ]
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
