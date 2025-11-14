import React from 'react';
import logo from '../../../assets/Images/logo (3).png'
import { IoPersonOutline } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";



const MidHeader = () => {
    return (
        <div className='flex items-center justify-between container py-2 mx-auto px-24' >
            <div>
                <img className='w-24' src={logo} alt="" />
            </div>
            <div>
                <label className="input w-120">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input className='pr-48' type="search" required placeholder="Search..." />
                </label>
            </div>
            <div className='flex items-center gap-4'>
                <div className='flex items-center gap-2'>
                    <IoPersonOutline className='text-2xl' />
                    <div>
                        <p className='ct text-xs'>Account</p>
                        <p className='tp'>Login / Register</p>
                    </div>
                </div>
                <div className='flex items-center gap-2'>
                    <CiShoppingCart className='text-3xl' />
                    <div>
                        <p className='ct text-xs'>Cart</p>
                        <p className='tp'>Items</p>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default MidHeader;