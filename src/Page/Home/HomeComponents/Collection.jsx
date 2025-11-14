import React from 'react';
import img1 from '../../../assets/Images/12.jpg';
import img2 from '../../../assets/Images/13.jpg';
import img3 from '../../../assets/Images/14.jpg';
import { Link } from 'react-router';

const Collection = () => {
    return (
        <div className='container mx-auto px-4 lg:px-24 flex flex-col sm:flex-col lg:flex-row items-center my-10 lg:justify-between gap-6'>
            <div className='flex w-full lg:w-108 bg-cover flex-col items-end px-8 py-12 rounded-md' style={{backgroundImage: `url(${img1})`}}>
               <h4 className='text-end text-white text-4xl font-semibold'>Women's <br /> Collection</h4>
               <Link to={"/Shop"}>
                   <button className='btn hover:scale-110 duration-800 border-none mt-2 shadow-none bcp'>Shop Now</button>
               </Link>
            </div>
            <div className='flex w-full lg:w-108 bg-cover rounded-md flex-col items-end px-8 py-12' style={{backgroundImage: `url(${img2})`}}>
               <h4 className='text-end text-white text-4xl font-semibold'>Children's <br /> Collection</h4>
               <Link to={"/Shop"}>
                   <button className='btn hover:scale-110 duration-800 mt-2 border-none shadow-none bcp'>Shop Now</button>
               </Link>
            </div>
            <div className='flex w-full lg:w-108 rounded-md bg-cover flex-col items-end px-8 py-12' style={{backgroundImage: `url(${img3})`}}>
               <h4 className='text-end text-white text-4xl font-semibold'>Men's <br /> Collection</h4>
               <Link to={"/Shop"}>
                   <button className='btn hover:scale-110 duration-800 mt-2 shadow-none border-none bcp'>Shop Now</button>
               </Link>
            </div>
        </div>
    );
};

export default Collection;
