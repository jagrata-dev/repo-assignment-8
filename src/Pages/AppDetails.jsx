import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useApps from "../Hooks/useApps";
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";
import review from "../assets/icon-review.png";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { setData } from "../Utils/localStorage";
import { toast } from "react-toastify";

const AppDetails = () => {
  const { products, loading } = useApps();
  const { id } = useParams();
  const [install, setInstall] = useState(true);
  
  
  useEffect(() =>{
    const installed = () =>{
    const savedList = JSON.parse(localStorage.getItem("Installed") || "[]");
       const data = savedList.find((p) => p.id == Number(id));
       console.log(data)
       if(data){setInstall(false)}
  }
  installed()
  }, [id])

  const showToast = () =>{
    toast("Installed Successfully")
  }

  const product = products.find((p) => p.id === Number(id));
  if (loading) return <p>Loading....</p>;

  const {
    image,
    downloads,
    ratings,
    companyName,
    reviews,
    title,
    size,
    ratingAvg,
  } = product;
  

  return (
    <div className="max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row mt-15 items-center md:gap-10 gap-2">
        <div>
          <img className="w-[350px] h-[300px]" src={image} alt="" />
        </div>
        <div>
          <div>
            <h1 className="text-[45px] font-bold">{title}</h1>
            <p>
              Developed by{" "}
              <span className="text-blue-600 text-[20px]">{companyName}</span>
            </p>
          </div>
          <div className="flex mt-10 gap-8">
            <div className="flex flex-col">
              <img className="w-8" src={download} alt="" />
              <span>Downloads</span>
              <span className="font-bold text-xl">{downloads} M</span>
            </div>
            <div className="flex flex-col">
              <img className="w-8" src={rating} alt="" />
              <span>Average Ratings</span>
              <span className="font-bold text-xl">{ratingAvg}</span>
            </div>
            <div className="flex flex-col">
              <img className="w-8" src={review} alt="" />
              <span>Total Reviews</span>
              <span className="font-bold text-xl">{reviews} </span>
            </div>
          </div>
          <button
            onClick={() => {setData(product); showToast()
              setInstall(false)
            }}
            className="btn mt-3 text-white bg-[#00D390]"
          >
            {install ? "Install" : "Installed"} ({size} MB)
          </button>
        </div>
      </div>


      <div className="space-y-3 mt-10">
        <h1 className="font-bold text-3xl">Ratings</h1>
        <div className="bg-base-100 border rounded-xl h-80 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              width={500}
              height={300}
              data={ratings}
              layout="vertical" 
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />{" "}
              
              <YAxis dataKey="name" type="category" />{" "}
             
              <Tooltip />
              <Legend />
              <Bar
                dataKey="count" 
                fill="#FF8811"
                activeBar={<Rectangle fill="gold" stroke="purple" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>


      <div className="mt-10">
        <h1 className="text-3xl font-bold">Description</h1>
        <div className="space-y-4 mt-4 mb-10">
            {products.map((p) => <div key={p.id} >{p.description}</div>)}
        </div>
      </div>
    </div>
  );
};

export default AppDetails;
