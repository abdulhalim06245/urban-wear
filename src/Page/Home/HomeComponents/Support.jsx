import React from 'react';
import { FiTruck } from "react-icons/fi";
import { MdHeadsetMic } from "react-icons/md";
import { TiHomeOutline } from "react-icons/ti";
import { IoCartOutline } from "react-icons/io5";

const Support = () => {
    const features = [
        {
            id: 1,
            title: "Free Shipping",
            subtitle: "Free shipping on all US order or order above $200",
            icon:<FiTruck className='text-4xl cp mx-auto' />
        },
        {
            id: 2,
            title: "24x7 Support",
            subtitle: "Contact us 24 hours a day, 7 days a week",
            icon:  <TiHomeOutline className='text-4xl cp mx-auto' />
        },
        {
            id: 3,
            title: "30 Days Return",
            subtitle: "Simply return it within 30 days for an exchange",
            icon: <IoCartOutline className='text-4xl cp mx-auto' />
        },
        {
            id: 4,
            title: "Payment Secure",
            subtitle: "Secure payment processing available 24/7",
            icon: <MdHeadsetMic className='text-4xl cp mx-auto' />
        }
    ];

    return (
        <div>
            <div className='container mx-auto px-4 lg:px-24 py-10 flex flex-col lg:flex-row items-center justify-between gap-6'>
                {features.map(f => (
                    <div key={f.id} className='border border-gray-200 w-full lg:w-80 rounded-md text-center px-4 py-6'>
                        {f.icon}
                        <p className='text-gray-600 font-semibold'>{f.title}</p>
                        <p className='text-gray-500 text-sm'>{f.subtitle}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Support;
