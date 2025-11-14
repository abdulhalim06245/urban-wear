import React, { useState } from 'react';
import logo from '../../../src/assets/Images/logo (3).png'
import TopHeader from './HeaderComponents/TopHeader';
import MidHeader from './HeaderComponents/MidHeader';
import Navbar from './HeaderComponents/Navbar';
import { IoMenu, IoClose, IoSearchOutline, IoPersonOutline, IoCartOutline } from 'react-icons/io5';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    return (
        <div>
            
                <div className="hidden lg:block">
                    <TopHeader />
                    <MidHeader />
                    <Navbar />
                </div>

                <div className="lg:hidden bg-white shadow-md p-3 flex items-center justify-between">
                    <button onClick={() => setMenuOpen(true)}>
                        <IoMenu size={26} />
                    </button>

                    <img src={logo} alt="logo" className="w-20" />

                    <div className="flex items-center gap-4">
                        <button onClick={() => setSearchOpen(true)}><IoSearchOutline size={22} /></button>
                        <IoPersonOutline size={22} />
                        <IoCartOutline size={24} />
                    </div>
                </div>

                {menuOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-40 z-40" onClick={() => setMenuOpen(false)}>
                        <div className="bg-white w-64 h-full p-4" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between mb-6">
                                <h2 className="text-lg font-semibold">Menu</h2>
                                <button onClick={() => setMenuOpen(false)}><IoClose size={24} /></button>
                            </div>
                            <ul className="space-y-4 text-base">
                                <li><a href="/">Home</a></li>
                                <li><a href="/Shop">Shop Now</a></li>
                                <li><a href="/About">About</a></li>
                                <li><a href="/Blog">Blog</a></li>
                                <li><a href="/Contact">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                )}

                {searchOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center" onClick={() => setSearchOpen(false)}>
                        <div className="bg-white w-10/12 p-4 rounded" onClick={(e) => e.stopPropagation()}>
                            <div className="flex justify-between mb-4">
                                <h2 className="font-semibold">Search</h2>
                                <button onClick={() => setSearchOpen(false)}><IoClose size={24} /></button>
                            </div>
                            <input type="text" placeholder="Search products..." className="border p-2 w-full rounded" />
                        </div>
                    </div>
                )}
        </div>
    );
};

export default Header;