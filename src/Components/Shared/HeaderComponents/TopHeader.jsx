import React from 'react';
import { MdPhoneInTalk } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa6";

const TopHeader = () => {
    return (
        <div className='bg-[#F8F8FB] flex items-center justify-between ct text-[12px] container mx-auto py-2 px-24'>
            <div className='flex items-center gap-4'>
                <div className='flex items-center gap-2'>
                    <MdPhoneInTalk />
                    <p className='text-[12px] ct'>01609429786</p>
                </div>
                <div className='flex items-center gap-2'>
                    <FaWhatsapp />
                    <p className='text-[12px] '>01609429786</p>
                </div>
            </div>
            <div>
                <p>World's Fastest Online Shopping Destination</p>
            </div>
            <div className='flex items-center gap-4'>
                <p>Help?</p>
                <p>Track order?</p>
                <p>English</p>
                <p>Contact us</p>
            </div>
        </div>
    );
};

export default TopHeader;