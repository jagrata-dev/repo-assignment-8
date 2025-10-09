import React, { useEffect, useState } from "react";
import NavBar from "../Components/NavBar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";
import LoadingSpinner from "../Pages/LoadingSpinner";
import Loader2 from "../Pages/Loader2";

const MainLayout = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);  
    }, 1000);
    return () => clearTimeout(timer);
  }, []); 

  return (
    <>
     {
      isLoading? <Loader2></Loader2> :<div className="flex flex-col min-h-screen">
      <div className="shadow">
        <div>
          <NavBar></NavBar>
        </div>
      </div>
      <div className="flex-1">
        <Outlet></Outlet>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
     }
    </>
  );
};

export default MainLayout;
