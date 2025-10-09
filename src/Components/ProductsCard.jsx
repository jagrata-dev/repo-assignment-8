import React from "react";
import download from "../assets/icon-downloads.png";
import rating from "../assets/icon-ratings.png";
import { Link } from "react-router";

const ProductsCard = ({ product }) => {
  const { image, title, downloads, ratingAvg, id } = product;
  return (
    <Link to={`/product/${id}`} className="card cursor-pointer border border-gray-300 bg-base-100 w-96 hover:scale-105 transition ease-in-out shadow-sm">
      <figure className="h-60 overflow-hidden">
        <img className="object-cover" src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div className="card-actions justify-between">
          <div className="badge bg-gray-200 text-green-600">
            {" "}
            <img className="h-3 w-3" src={download} alt="" /> {downloads} M
          </div>
          <div className="badge text-orange-600 bg-orange-100">
            {" "}
            <img className="h-3 w-3" src={rating} alt="" /> {ratingAvg}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductsCard;
