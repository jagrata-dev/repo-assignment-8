import React, { useEffect, useState } from "react";
import useApps from "../Hooks/useApps";
import ProductsCard from "../Components/ProductsCard";
import searchIcon from '../assets/Group (2).png'
import { Link } from "react-router";
import LoadingSpinner from "./LoadingSpinner";
import Loader2 from "./Loader2";

const Apps = () => {
  const [isLoading, setIsLoading] = useState(true);
  const[pageLoading, setPageLoading] = useState(true)

  const { products} = useApps();
  const [search, setSearch] = useState("");

  const term = search.trim().toLocaleLowerCase();
  const searchedProducts = term
    ? products.filter((product) => 
        product.title.toLocaleLowerCase().includes(term)
      )
    : products;
      
        useEffect(() => {
          const timer = setTimeout(() => {
            setPageLoading(false);  
          }, 1000);
          return () => clearTimeout(timer);
        }, []);


      useEffect(() => {
    if (search) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false); 
    }
  }, [search]);

    
  return (
    <>
      {
        pageLoading ? <Loader2></Loader2>:
        <div className="max-w-[1600px] mx-auto">
        <div className="mt-10 mb-3">
            <p className="text-center font-bold text-3xl">Our All Applications</p>
            <p className="text-center">Explore All Apps on the Market developed by us. We code for Millions</p>
        </div>

       <div className="flex justify-between py-5 items-center">
        <h1 className="text-3xl font-semibold">
          ({searchedProducts.length}) Apps Found
        </h1>
        <label className="input">
           <img src={searchIcon} alt="" />
          <input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search Apps"
          />
        </label>
      </div>
  
      
         {
           
        isLoading ? <Loader2></Loader2> :searchedProducts.length === 0 ? <div><p className="text-6xl mt-10 text-center">  No Apps Found</p>
          </div>
         :
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-10 gap-10">
        {searchedProducts.map((product) => (
          <ProductsCard key={product.id} product={product}></ProductsCard>
        ))}
      </div>
    }
      
    </div>
      }
    </>
  );
};

export default Apps;
