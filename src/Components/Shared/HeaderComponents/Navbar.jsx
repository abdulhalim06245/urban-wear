import React from 'react';
import { BiCategory } from "react-icons/bi";
import { Link, NavLink } from 'react-router';
import { IoCartOutline } from "react-icons/io5";



const Navbar = () => {
    return (
        <div className='border-y border-gray-200 py-2'>
            <div className='flex items-center justify-between container mx-auto px-24'>
                <Link to={"/Shop"}>
                    <div className='hover:scale-110 duration-500'>
                        <div className='flex  items-center gap-2 bcp px-6 py-2 rounded-md '>
                            <BiCategory />
                            <p>All Category</p>
                        </div>
                    </div>
                </Link>
                <div className='flex items-center gap-12'>
                    <div>
                        <NavLink className={({ isActive }) => isActive ? `cp text-lg` : ``} to={"/"}><a href="">Home</a></NavLink>
                    </div>
                    <div>
                        <NavLink className={({ isActive }) => isActive ? `cp text-lg` : ``} to={"/Shop"}><a href="">Shop now</a></NavLink>
                    </div>
                    <div>
                        <NavLink className={({ isActive }) => isActive ? `cp text-lg` : ``} to={"/About"}><a href="">About</a></NavLink>
                    </div>
                    <div>
                        <NavLink className={({ isActive }) => isActive ? `cp text-lg` : ``} to={"/Blog"}><a href="">Blog</a></NavLink>
                    </div>
                    <div>
                        <NavLink className={({ isActive }) => isActive ? `cp text-lg` : ``} to={"/Contact"}><a href="">Contact</a></NavLink>
                    </div>
                </div>
                <Link to={"/Shop"}>
                    <div className=' hover:scale-110 duration-500'>
                        <div className='flex items-center gap-2 bcp px-6 py-2 rounded-md '>
                            <IoCartOutline className='text-xl' />
                            <p>Shop Now</p>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Navbar;