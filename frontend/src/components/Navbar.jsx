import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, Heart, Search, User, LogOut, Package, XCircle, Star } from 'lucide-react';

export const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const cartItemsCount = cart?.items ? cart.items.reduce((acc, item) => acc + item.quantity, 0) : 0;

    return (
        <header className="w-full">
            {/* Top Banner */}
            <div className="bg-black text-white text-xs sm:text-sm py-3 px-4 flex justify-center items-center relative">
                <div className="w-full max-w-[1200px] flex items-center justify-between mx-auto">
                    <div className="hidden md:block w-[120px]"></div>
                    <p className="flex-1 text-center font-light tracking-wide text-[#FAFAFA]">
                        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
                        <a href="#" className="font-semibold underline ml-1 hover:text-gray-300">ShopNow</a>
                    </p>
                    <div className="flex items-center gap-1 cursor-pointer font-normal text-[#FAFAFA]">
                        English 
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white border-b border-gray-200 pt-6 pb-4">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-10">
                        <div className="flex items-center">
                            <Link to="/" className="text-2xl font-bold tracking-tight text-black font-inter">
                                Exclusive
                            </Link>
                        </div>
                        
                        <div className="hidden md:flex items-center space-x-12">
                            <Link to="/" className="text-black font-semibold text-base underline underline-offset-[6px] decoration-gray-400">Home</Link>
                            <Link to="/contact" className="text-black font-normal text-base hover:underline underline-offset-[6px] decoration-gray-400">Contact</Link>
                            <Link to="/about" className="text-black font-normal text-base hover:underline underline-offset-[6px] decoration-gray-400">About</Link>
                            {!user && <Link to="/register" className="text-black font-normal text-base hover:underline underline-offset-[6px] decoration-gray-400">Sign Up</Link>}
                        </div>

                        <div className="flex items-center space-x-4 sm:space-x-6">
                            <div className="hidden sm:flex items-center relative">
                                <input 
                                    type="text" 
                                    placeholder="What are you looking for?" 
                                    className="bg-[#F5F5F5] text-sm text-gray-800 rounded-sm py-2 px-4 pr-10 w-64 focus:outline-none placeholder:text-xs placeholder:text-gray-500 font-normal"
                                />
                                <Search className="w-5 h-5 absolute right-3 text-black font-bold cursor-pointer" />
                            </div>
                            
                            <button className="text-black hover:text-red-500 transition-colors">
                                <Heart className="w-6 h-6 stroke-[1.5px]" />
                            </button>
                            
                            <Link to="/cart" className="relative text-black hover:text-red-500 transition-colors text-center flex flex-col items-center">
                                <ShoppingCart className="w-6 h-6 stroke-[1.5px]" />
                                {user && cartItemsCount > 0 && (
                                    <span className="absolute -top-1 -right-2 inline-flex items-center justify-center min-w-[18px] h-[18px] text-[10px] font-bold text-white bg-[#DB4444] rounded-full px-1">
                                        {cartItemsCount}
                                    </span>
                                )}
                            </Link>

                            {user ? (
                                <div className="relative">
                                    <button 
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="h-8 w-8 rounded-full bg-[#DB4444] flex items-center justify-center text-white focus:outline-none"
                                    >
                                        <User className="h-5 w-5" />
                                    </button>
                                    
                                    {dropdownOpen && (
                                        <div className="absolute right-0 mt-3 w-60 rounded-md shadow-[0_4px_10px_rgba(0,0,0,0.5)] bg-gradient-to-br from-[#1a1a1ae6] to-[#0a0a0ae6] backdrop-blur-md ring-1 ring-black ring-opacity-5 z-50 text-white p-2 border border-gray-700/50">
                                            <div className="py-2 flex flex-col gap-1" role="menu">
                                                <a href="#" className="group flex items-center px-4 py-2 text-sm font-normal hover:bg-white/10 rounded-md transition-colors w-full" role="menuitem">
                                                    <User className="mr-3 h-5 w-5 text-white stroke-[1.5px]" aria-hidden="true" /> Manage My Account
                                                </a>
                                                <a href="#" className="group flex items-center px-4 py-2 text-sm font-normal hover:bg-white/10 rounded-md transition-colors w-full" role="menuitem">
                                                    <Package className="mr-3 h-5 w-5 text-white stroke-[1.5px]" aria-hidden="true" /> My Order
                                                </a>
                                                <a href="#" className="group flex items-center px-4 py-2 text-sm font-normal hover:bg-white/10 rounded-md transition-colors w-full" role="menuitem">
                                                    <XCircle className="mr-3 h-5 w-5 text-white stroke-[1.5px]" aria-hidden="true" /> My Cancellations
                                                </a>
                                                <a href="#" className="group flex items-center px-4 py-2 text-sm font-normal hover:bg-white/10 rounded-md transition-colors w-full" role="menuitem">
                                                    <Star className="mr-3 h-5 w-5 text-white stroke-[1.5px]" aria-hidden="true" /> My Reviews
                                                </a>
                                                <button onClick={handleLogout} className="group flex w-full items-center px-4 py-2 text-sm font-normal hover:bg-white/10 rounded-md transition-colors" role="menuitem">
                                                    <LogOut className="mr-3 h-5 w-5 text-white stroke-[1.5px]" aria-hidden="true" /> Logout
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};
