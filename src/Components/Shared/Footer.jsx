import React from 'react';
import { FaGoogle, FaGooglePlay, FaApple, FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaCcVisa, FaCcApplePay, FaCcPaypal, FaGooglePay } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { IoCallOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";

const Footer = () => {
    return (
        <div>
            <div className='container mx-auto px-4 lg:px-24 border-y border-gray-200 py-8 
                grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between gap-6'>
                
                <div className='space-y-4'>
                    <div className='flex items-center gap-2'>
                        <FaGoogle className='text-3xl' />
                        <h2 className='text-2xl font-semibold'>Gravit</h2>
                    </div>
                    <p className='text-gray-500'>
                        Sakib is the biggest market of grocery products. 
                        <br />Get your daily needs from our store.
                    </p>
                    <div className='flex items-center gap-4'>
                        <div className='flex items-center rounded-md gap-2 border border-gray-400 px-4 py-2 w-40'>
                            <FaGooglePlay />
                            <p>Google Play</p>
                        </div>
                        <div className='flex items-center rounded-md gap-2 border border-gray-400 px-4 py-2 w-40'>
                            <FaApple />
                            <p>App Store</p>
                        </div>
                    </div>
                </div>

                <div className='space-y-4'>
                    <h2 className='text-xl font-semibold text-gray-700'>Category</h2>
                    <div className='text-gray-500 space-y-2'>
                        <p>Dairy & milk</p>
                        <p>Snack & Spice</p>
                        <p>Fast foods</p>
                        <p>Juice & Drinks</p>
                        <p>Bakery</p>
                        <p>Seafoods</p>
                    </div>
                </div>

                <div className='space-y-4'>
                    <h2 className='text-xl font-semibold text-gray-700'>Company</h2>
                    <div className='text-gray-500 space-y-2'>
                        <p>About us</p>
                        <p>Delivery</p>
                        <p>Legal Notice</p>
                        <p>Terms & Conditions</p>
                        <p>Secure Payments</p>
                        <p>Contact us</p>
                    </div>
                </div>

                <div className='space-y-4'>
                    <h2 className='text-xl font-semibold text-gray-700'>Contact</h2>
                    <div className='flex items-center gap-2'>
                        <FiMapPin />
                        <p>2548 Broaddus Maple Court, <br /> Madisonville KY 4783, USA.</p>
                    </div>
                    <div className='flex items-center gap-2'>
                        <IoCallOutline />
                        <p>+0398464636</p>
                    </div>
                    <div className='flex items-center gap-2'>
                        <MdOutlineEmail />
                        <p>abc123@gmail.com</p>
                    </div>
                    <div className='flex items-center gap-3 text-xl'>
                        <FaFacebook />
                        <FaInstagram />
                        <FaTwitter />
                        <FaWhatsapp />
                    </div>
                </div>
            </div>

            {/* bottom part */}
            <div className='flex flex-col lg:flex-row items-center justify-between container mx-auto px-4 lg:px-24 py-6 gap-4'>
                <p>Copyright © 2025 <span className='cp'>Sakib</span> all rights reserved. Powered by <span className='cp'>Sakib</span>.</p>
                <div className='flex items-center gap-2 text-3xl'>
                    <FaCcVisa />
                    <FaCcApplePay />
                    <FaCcPaypal />
                    <FaGooglePay />
                </div>
            </div>
        </div>
    );
};

export default Footer;
