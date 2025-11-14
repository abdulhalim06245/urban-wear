import React from 'react';
import SectionHeading from '../../../Components/Shared/SectionHeading';
import usedata from '../../../Hooks/usedata';
import ProductCard from '../../../Components/Shared/ProductCard';

const NewProducts = () => {
    const {products} = usedata()
    return (
        <div>
            <div className='container mx-auto px-24 py-10'>
                <div className='text-center lg:text-left'>
                    <SectionHeading heading={"Day Of "} colorheading={"The Deal"} description={"Don't wait. The time will never be just right."}></SectionHeading>
                </div>
                <div>
                    <div className='flex items-center  flex-wrap gap-4 lg:gap-0 justify-between pt-10'>
                        {
                            products.slice(-5).map((product)=><ProductCard product={product}></ProductCard>)
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewProducts;