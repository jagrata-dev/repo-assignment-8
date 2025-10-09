import React, { useEffect, useState } from "react";
import playStore from "../assets/fi_16076057.png";
import appStore from "../assets/Group.png";
import Hero from "../assets/hero.png";
import ProductsCard from "../Components/ProductsCard";
import useApps from "../Hooks/useApps";
import { Link } from "react-router";
import LoadingSpinner from "./LoadingSpinner";
import Loader2 from "./Loader2";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setIsLoading(false);  
      }, 1000);
      return () => clearTimeout(timer);
    }, []); 


  const { products, loading, error } = useApps();
  const slicedProducts = products.slice(0, 8);
  console.log(products);
  return (
    <>
    {
      isLoading ? <Loader2></Loader2> :
      <div>
      <div className="mt-10">
        <p className="text-[72px] leading-tight font-bold text-center">
          We Build <br />{" "}
          <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </p>
      </div>
      <div>
        <p className="text-[#627382] text-center py-5">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br /> Our goal is to turn your
          ideas into digital experiences that truly make an impact.
        </p>
      </div>
      <div className="flex justify-center gap-10">
        <a
          target="_blank"
          href="https://play.google.com/store/games?hl=en"
          className="flex btn items-center gap-2"
        >
          {" "}
          <img src={playStore} alt="" /> Google Play
        </a>

        <a
          target="_blank"
          href="https://www.apple.com/app-store/"
          className="flex btn items-center gap-2"
        >
          {" "}
          <img src={appStore} alt="" /> App Store
        </a>
      </div>
      <div className="mt-10 mx-auto">
        <img className="mx-auto w-100 md:w-200" src={Hero} alt="" />
      </div>

      <div className="bg-gradient-to-r mb-10 from-[#632EE3] to-[#9F62F2]">
        <div className="p-8 max-w-[1600px] mx-auto">
          <p className="text-white text-center text-3xl font-semibold pb-8">
            Trusted by Millions, Built for You
          </p>
          <div className="flex justify-around">
            <div className="flex flex-col">
              <span className="text-[16px ] text-white">Total Downloads</span>
              <span className="text-white  font-bold md:text-[60px]">
                29.6M
              </span>
              <span className="text-[16px] text-white">
                21% more than last month
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] text-white">Total Reviews</span>
              <span className="text-white  font-bold md:text-[60px]">906K</span>
              <span className="text-[16px] text-white">
                46% more than last month
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] text-white">Active Apps</span>
              <span className="text-white font-bold md:text-[60px]">132+</span>
              <span className="text-[16px] text-white">
                31 more will Launch
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto">
        <p className="text-center text-5xl font-medium">Trending Apps</p>
        <p className="text-center text-[15px] text-[#627382] mt-5 mb-8">
          Explore All Trending Apps on the Market developed by us
        </p>

        {loading ? (
          <LoadingSpinner></LoadingSpinner>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {slicedProducts.map((product) => (
              <ProductsCard key={product.id} product={product}></ProductsCard>
            ))}
          </div>
        )}

        <div className="text-white mt-5 btn w-30 flex mx-auto font-bold bg-gradient-to-r mb-10 from-[#632EE3] to-[#9F62F2]">
          <Link to="/apps">See All</Link>
        </div>
      </div>
    </div>
    }
    </>
  );
};

export default Home;
