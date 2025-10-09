import React, { useEffect, useState } from "react";
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";
import { toast } from "react-toastify";
import useApps from "../Hooks/useApps";
import LoadingSpinner from "./LoadingSpinner";
import Loader2 from "./Loader2";

const Installation = () => {
  const [isLoading, setIsLoading] = useState(true);
      
        useEffect(() => {
          const timer = setTimeout(() => {
            setIsLoading(false);  
          }, 1000);
          return () => clearTimeout(timer);
        }, []); 


  const{loading} = useApps()
  const [saved, setSaved] = useState([]);
  const [order, setOrder] = useState("none");

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("Installed"));
    if (savedList) setSaved(savedList);
  }, []);

  const sortedItem = () => {
    if (order === "price-asc") {
      return [...saved].sort((a, b) => a.size - b.size);
    } else if (order === "price-dsc") {
      return [...saved].sort((a, b) => b.size - a.size);
    } else {
      return saved;
    }
  };

  const handleToRemove = (id) => {
    toast("Uninstalled Done!")
    const existingList = JSON.parse(localStorage.getItem("Installed"));
    let updatedList = existingList.filter(p => p.id !== id)
    setSaved(updatedList)
    localStorage.setItem("Installed", JSON.stringify(updatedList));
  };

  return (
    <>
    {
      isLoading ? <Loader2></Loader2> :
      <div className="max-w-[1600px] mx-auto">
      <div className="mt-10 mb-3">
        <p className="text-center font-bold text-3xl">Your Installed Apps</p>
        <p className="text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex justify-between py-5 items-center">
        <h1 className="text-3xl font-semibold">{saved.length} Apps Found</h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="none">Sort By Size</option>
            <option value="price-asc">Low-High</option>
            <option value="price-dsc">High-Low</option>
          </select>
        </label>
      </div>

      <div>
        {
          loading ? <LoadingSpinner count={1}></LoadingSpinner>:
          <div className="space-y-3">
          {sortedItem().map((p) => (
            <div className="shadow rounded-xl border p-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-5">
                  <div>
                    <img className="h-[80px] w-[80px]" src={p.image} alt="" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-semibold">{p.title}</h1>
                    <div className="flex gap-4">
                      <span className="flex items-center text-[#00D390]">
                        <img
                          className="h-[15px] w-[15px]"
                          src={download}
                          alt=""
                        />
                        {p.downloads}M
                      </span>
                      <span className="flex text-[#FF8811] items-center">
                        <img
                          className="h-[15px] w-[15px]"
                          src={rating}
                          alt=""
                        />
                        {p.ratingAvg}
                      </span>
                      <span>{p.size}MB</span>
                    </div>
                  </div>
                </div>
                <div>
                  <button onClick={() =>handleToRemove(p.id)} className="btn text-white font-semibold bg-[#00D390]">
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        }
      </div>
    </div>
    }
    </>
  );
};

export default Installation;
