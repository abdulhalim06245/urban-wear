import React, { useState } from 'react';
import usedata from '../../Hooks/usedata';
import { useParams } from 'react-router';
import { FaStar } from "react-icons/fa";
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';

const SingleProductPage = () => {
  const { id } = useParams();
  const { products } = usedata();
  const findProducts = products.find(p => p.id == id);

  // 🔹 Counter setup
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1)); // ১ এর নিচে যাবে না
  };

  return (
    <div>
      <div className="container mx-auto px-4 lg:px-24 my-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 justify-center">
          <img
            className="w-full lg:w-120 rounded-md object-cover"
            src={findProducts?.image}
            alt={findProducts?.name}
          />
          <div className="w-full lg:w-auto">
            <p className="text-green-600 font-semibold uppercase tracking-wide">
              {findProducts?.categoryName}
            </p>
            <h3 className="text-3xl lg:text-4xl font-semibold mt-2">{findProducts?.name}</h3>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-yellow-600">
                {[...Array(5)].map((_, i) => <FaStar key={i} />)}
              </div>
              <p className="text-gray-500 text-sm">Total Ratings: {findProducts?.ratings}</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <p className="text-2xl font-bold">${findProducts?.price}</p>
              <p className="line-through text-gray-500">${findProducts?.mrp}</p>
            </div>
            <div className="mt-4 space-y-1">
              <p className="text-gray-600">{findProducts?.description}</p>
              <p className="text-gray-500"><span className="font-semibold text-black">SKU:</span> {findProducts?.sku}</p>
              <p className="text-gray-500"><span className="font-semibold text-black">Stock:</span> {findProducts?.stock}</p>
              <p className="text-gray-500"><span className="font-semibold text-black">Closure:</span> {findProducts?.closure}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <p className="font-bold mr-2">Size:</p>
              {findProducts?.weightOptions?.map((w, i) => (
                <div key={i} className="text-gray-600 btn btn-xs">
                  {w}
                </div>
              ))}
            </div>

            {/* 🔹 Counter + Add to Cart */}
            <div className="flex items-center gap-4 mt-5">
              <div className="flex items-center gap-4 border border-gray-200 px-8 py-2 rounded-md">
                <button onClick={handleDecrement} className="font-bold text-xl">-</button>
                <p className="text-lg font-medium">{quantity}</p>
                <button onClick={handleIncrement} className="font-bold text-xl">+</button>
              </div>
              <button className="btn bcp text-white">Add To Cart</button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:block container mx-auto px-24 mb-10">
        <div className="my-8">
          <SectionHeading
            heading={"Top Rated"}
            colorheading={"Selling Product"}
            description={"High-quality denim jeans for men with a comfortable"}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
