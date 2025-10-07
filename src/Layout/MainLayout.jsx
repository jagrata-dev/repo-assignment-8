import React from "react";
import NavBar from "../Components/NavBar";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";

const MainLayout = () => {
  return (
    <div>
      <div className="shadow">
        <div className="max-w-[1400px] mx-auto">
          <NavBar></NavBar>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto">
        <Outlet></Outlet>
      </div>
      <div className="max-w-[1400px] mx-auto">
        <Footer></Footer>
      </div>
    </div>
  );
};

export default MainLayout;
