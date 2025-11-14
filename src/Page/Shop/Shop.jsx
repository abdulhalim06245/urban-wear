import React, { useState } from 'react';
import usedata from '../../Hooks/usedata';
import ProductCard from '../../Components/Shared/ProductCard';

const Shop = () => {
    const { products, categories } = usedata();
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedWidth, setSelectedWidth] = useState(null);

    const handleCategorySelect = (id) => {
        setSelectedCategory(prev => (prev === id ? null : id));
    };

    const handleWidthSelect = (width) => {
        setSelectedWidth(prev => (prev === width ? null : width));
    };

    const filterData = products.filter(product => {
        const matchCategory = selectedCategory ? product.categoryId === selectedCategory : true;
        const matchWidth = selectedWidth ? product.width === selectedWidth : true;
        return matchCategory && matchWidth;
    });

    return (
        <div className="container mx-auto px-4 lg:px-24 my-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-2  border border-gray-200 lg:h-120 p-4 rounded-lg">
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 items-start">
                        <div>
                            <p className="border-b border-gray-200 pb-2 mb-3 lg:mb-5 font-semibold text-center lg:text-left">
                                Category
                            </p>
                            <div className="flex flex-col items-center lg:items-start space-y-1">
                                {categories.map(category => (
                                    <label
                                        key={category.id}
                                        className="flex items-center gap-2 text-sm cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedCategory === category.id}
                                            onChange={() => handleCategorySelect(category.id)}
                                        />
                                        {category.name}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="border-b border-gray-200 pb-2 mb-3 lg:my-5 font-semibold text-center lg:text-left">
                                Width
                            </p>
                            <div className="flex flex-col items-center lg:items-start space-y-1">
                                {[...new Set(products.map(p => p.width))].map(width => (
                                    <label
                                        key={width}
                                        className="flex items-center gap-2 text-sm cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedWidth === width}
                                            onChange={() => handleWidthSelect(width)}
                                        />
                                        {width}
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-10 flex justify-center">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center">
                        {filterData.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
