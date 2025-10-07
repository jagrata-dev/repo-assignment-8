import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Errorpage from "../Pages/Errorpage";
import Home from "../Pages/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";

 const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <Errorpage></Errorpage>,
    children:[
        {
          index: true,
          element: <Home></Home>
        },
        {
          path: "/apps",
          element: <Apps></Apps>
        },
        {
          path: "/installation",
          element: <Installation></Installation>
        },
    ]
  },
]);

export default router