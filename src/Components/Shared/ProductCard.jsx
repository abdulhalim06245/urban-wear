import React from 'react';
import { FaStar } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { Link } from 'react-router';


const ProductCard = ({ product }) => {
    return (
        <div>
            <div className='w-64 h-92 pb-2 border border-gray-200 rounded-md'>
                <Link to={`/Shop/${product.id}`}>
                    <img  className='w-64 hover:scale-105 duration-500 overflow-hidden' src={product.image} alt="" />
                    <div className='p-3 pl-5'>
                        <p className='text-gray-500'>{product.categoryName}</p>
                        <h2 className='font-semibold'>{product.name}</h2>
                        <div className='flex items-center py-2 gap-1 text-yellow-600'>
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                        </div>
                        <div className='flex  gap-2'>
                            <div className='flex items-center'>
                                <FaBangladeshiTakaSign />
                                <p className='cp'>{product.price}</p>
                            </div>
                            <div className='line-through flex items-center text-gray-500'>
                                <FaBangladeshiTakaSign />
                                <p>{product.mrp}</p>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;