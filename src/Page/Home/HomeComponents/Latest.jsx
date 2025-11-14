import React from 'react';
import exclusive from '../../../assets/Images/execulisive colloction.jpg';
import { Link } from 'react-router';

const Latest = () => {
    return (
        <div className='container mx-auto px-4 lg:px-24'>
            <div
                style={{ backgroundImage: `url(${exclusive})` }}
                className='rounded-md mx-auto mb-10 flex items-center justify-center lg:justify-end lg:h-[60vh] sm:h-[50vh] sm:bg-left sm:bg-cover lg:bg-cover'
            >
                <div className='text-white flex flex-col py-4 items-center lg:items-end text-center lg:text-end gap-4 px-4 sm:px-8 lg:px-16'>
                    <p className='text-xl sm:text-2xl lg:text-3xl font-semibold'>30% off sale</p>
                    <h3 className='text-2xl sm:text-3xl lg:text-5xl font-semibold'>
                        Latest Exclusive <br /> Summer Collection
                    </h3>
                    <Link to={"/Shop"}>
                        <button className='bcp px-4 hover:scale-110 duration-500 py-2 rounded-md text-sm sm:text-base lg:text-base'>
                            Shop Now
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Latest;
