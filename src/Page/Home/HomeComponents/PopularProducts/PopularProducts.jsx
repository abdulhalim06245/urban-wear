import React, { useState } from 'react';
import SectionHeading from '../../../../Components/Shared/SectionHeading';
import usedata from '../../../../Hooks/usedata';
import ProductCard from '../../../../Components/Shared/ProductCard';
import { TbCategory } from "react-icons/tb";
import { Link } from 'react-router';


const PopularProducts = () => {
    const { categories, products } = usedata()
    const [categoryId, setcategoryId] = useState()
    const handleCategoryId = (id) => (
        setcategoryId(id)
    )
    const filterproduct = categoryId ? products.filter((product) => product.categoryId == categoryId) : products
    return (
        <div className='container mx-auto  px-24 py-24'>
            <div className='flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6'>
                <div className='mb-4 lg:mb-0'>
                    <SectionHeading
                        heading={"Popular"}
                        colorheading={"Products"}
                        description={"Shop online for new arrivals and get free shipping!"}
                    />
                </div>
                <div className='flex flex-wrap gap-4 lg:flex-row lg:gap-8'>
                    {categories.map((category) => (
                        <div key={category.id} className='hover:scale-110 duration-500'>
                            <p
                                onClick={() => handleCategoryId(category?.id)}
                                className='cursor-pointer'
                            >
                                {category.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div >
                <div className='flex items-center justify-between gap-2 mb-4 flex-wrap mt-12'>
                    {
                        filterproduct.sort((a, b) => b.rating - a.rating)
                            .slice(0, 10).map((product) => <ProductCard product={product}></ProductCard>)
                    }
                </div>
            </div>
            <div className='flex justify-center'>
                <Link to={"/Shop"}>
                    <div className='flex items-center hover:scale-110 duration-500 cursor-pointer gap-2 bcp px-6 py-4 font-semibold rounded-md w-54 text-white '>
                        <TbCategory />
                        <p>View All Products</p>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default PopularProducts;