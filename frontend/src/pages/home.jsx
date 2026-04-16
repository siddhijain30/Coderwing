import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Eye, Heart, Star, ChevronRight, ArrowRight, ArrowLeft } from 'lucide-react';

export const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/products/all");
                setProducts(res.data);
            } catch (error) {
                console.error("Failed to fetch products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const dummyProducts = [
        { _id: '1', name: "HAVIT HV-G92 Gamepad", price: 120, oldPrice: 160, discount: "-40%", rating: 5, reviews: 88, image: "https://images.unsplash.com/photo-1628196144005-59b3c58c0df1?auto=format&fit=crop&q=80&w=600" },
        { _id: '2', name: "AK-900 Wired Keyboard", price: 960, oldPrice: 1160, discount: "-35%", rating: 4, reviews: 75, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600" },
        { _id: '3', name: "IPS LCD Gaming Monitor", price: 370, oldPrice: 400, discount: "-30%", rating: 5, reviews: 99, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=600" },
        { _id: '4', name: "S-Series Comfort Chair", price: 375, oldPrice: 400, discount: "-25%", rating: 4.5, reviews: 99, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=600" }
    ];

    const displayProducts = products.length > 0 ? products : dummyProducts;

    const handleAddToCart = (productId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        addToCart(productId);
    };

    return (
        <div className="bg-white min-h-screen font-sans w-full pb-10">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="flex flex-col md:flex-row pb-14 border-b border-gray-100">
                    {/* Sidebar */}
                    <div className="w-full md:w-56 pt-10 md:pr-4 md:border-r border-gray-200 hidden md:block">
                        <ul className="space-y-4 text-black text-base font-normal">
                            <li className="flex justify-between items-center cursor-pointer hover:text-black">Woman's Fashion <ChevronRight className="w-5 h-5 text-black" /></li>
                            <li className="flex justify-between items-center cursor-pointer hover:text-black">Men's Fashion <ChevronRight className="w-5 h-5 text-black" /></li>
                            <li className="cursor-pointer hover:text-black mt-2">Electronics</li>
                            <li className="cursor-pointer hover:text-black mt-2">Home & Lifestyle</li>
                            <li className="cursor-pointer hover:text-black mt-2">Medicine</li>
                            <li className="cursor-pointer hover:text-black mt-2">Sports & Outdoor</li>
                            <li className="cursor-pointer hover:text-black mt-2">Baby's & Toys</li>
                            <li className="cursor-pointer hover:text-black mt-2">Groceries & Pets</li>
                            <li className="cursor-pointer hover:text-black mt-2">Health & Beauty</li>
                        </ul>
                    </div>
                    {/* Main Banner */}
                    <div className="flex-1 md:pt-10 md:pl-10">
                        <div className="bg-black text-[#FAFAFA] relative overflow-hidden h-[344px] flex items-center px-10 md:px-16 w-full object-cover">
                            <div className="z-10 flex flex-col space-y-5 max-w-sm ml-6">
                                <div className="flex items-center space-x-4 mb-2">
                                    <div className="text-[#FAFAFA]">
                                         <svg viewBox="0 0 384 512" width="24" height="24" fill="currentColor">
                                            <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
                                        </svg>
                                    </div>
                                    <h3 className="text-base font-normal">iPhone 14 Series</h3>
                                </div>
                                <h1 className="text-4xl md:text-[3rem] font-semibold leading-[1.2] tracking-wider mb-2">
                                    Up to 10% <br/> off Voucher
                                </h1>
                                <a href="#" className="font-semibold underline underline-offset-8 flex items-center space-x-2 w-max hover:text-gray-300 mt-2">
                                    <span>Shop Now</span> <ArrowRight className="w-5 h-5 ml-1" />
                                </a>
                            </div>
                            
                            {/* Dummy visual placeholder for phone image */}
                            <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:flex items-center justify-center opacity-80 mix-blend-screen overflow-visible">
                                <img src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=800" className="object-cover h-full w-full opacity-60 ml-20 scale-150 rotate-[20deg]" alt="phone banner"/>
                                <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent"></div>
                            </div>

                            {/* Dots Indicator */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
                                <span className="w-3 h-3 rounded-full bg-gray-500 opacity-50"></span>
                                <span className="w-3 h-3 rounded-full bg-gray-500 opacity-50"></span>
                                <span className="w-3 h-3 rounded-full bg-[#DB4444] ring-2 ring-white ring-offset-2 ring-offset-black"></span>
                                <span className="w-3 h-3 rounded-full bg-gray-500 opacity-50"></span>
                                <span className="w-3 h-3 rounded-full bg-gray-500 opacity-50"></span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Flash Sales Section */}
                <div className="mt-16 mb-20">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-5 h-10 bg-[#DB4444] rounded-sm"></div>
                        <h3 className="text-[#DB4444] font-bold text-base tracking-wide">Today's</h3>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-end space-y-4 sm:space-y-0 sm:space-x-12 lg:space-x-[80px]">
                            <h2 className="text-4xl font-semibold tracking-wider text-black">Flash Sales</h2>
                            
                            {/* Countdown */}
                            <div className="flex items-center space-x-4 ml-6">
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-semibold text-black mb-1">Days</span>
                                    <span className="text-[2rem] font-bold tracking-tighter leading-none">03</span>
                                </div>
                                <div className="flex flex-col mb-1 text-[2rem] text-[#DB4444] font-bold mx-1">
                                    <span className="my-auto pt-4">:</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-semibold text-black mb-1">Hours</span>
                                    <span className="text-[2rem] font-bold tracking-tighter leading-none">23</span>
                                </div>
                                <div className="flex flex-col mb-1 text-[2rem] text-[#DB4444] font-bold mx-1">
                                    <span className="my-auto pt-4">:</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-semibold text-black mb-1">Minutes</span>
                                    <span className="text-[2rem] font-bold tracking-tighter leading-none">19</span>
                                </div>
                                <div className="flex flex-col mb-1 text-[2rem] text-[#DB4444] font-bold mx-1">
                                    <span className="my-auto pt-4">:</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-xs font-semibold text-black mb-1">Seconds</span>
                                    <span className="text-[2rem] font-bold tracking-tighter leading-none">56</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex space-x-2">
                            <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
                                <ArrowLeft className="w-6 h-6 text-black" />
                            </button>
                            <button className="w-[46px] h-[46px] rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors">
                                <ArrowRight className="w-6 h-6 text-black" />
                            </button>
                        </div>
                    </div>

                    {/* Products Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
                        {displayProducts.slice(0,4).map((product, idx) => (
                            <div key={product._id || idx} className="group relative w-full mb-4">
                                <div className="relative bg-[#F5F5F5] rounded-[4px] aspect-[1/1] overflow-hidden flex items-center justify-center p-8 mb-4 shadow-[0_0_2px_rgba(0,0,0,0.05)]">
                                    {/* Discount Badge */}
                                    <div className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs font-normal px-3 py-1 rounded-[4px] z-10">
                                        {product.discount || "-40%"}
                                    </div>
                                    
                                    {/* Actions */}
                                    <div className="absolute top-3 right-3 flex flex-col space-y-2 z-10 opacity-100">
                                        <button className="w-[34px] h-[34px] bg-white rounded-full flex items-center justify-center hover:bg-red-50 text-black">
                                            <Heart className="w-5 h-5 stroke-[1.5px]" />
                                        </button>
                                        <button className="w-[34px] h-[34px] bg-white rounded-full flex items-center justify-center hover:bg-red-50 text-black">
                                            <Eye className="w-5 h-5 stroke-[1.5px]" />
                                        </button>
                                    </div>
                                    <img 
                                        src={product.image} 
                                        alt={product.name} 
                                        className="object-contain w-3/4 max-h-[160px] mix-blend-darken hover:scale-110 transition-transform duration-300" 
                                    />
                                    {/* Add to Cart button */}
                                    <button 
                                        onClick={() => handleAddToCart(product._id)}
                                        className="absolute bottom-0 left-0 w-full bg-black text-white text-center py-2.5 text-base font-semibold translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center"
                                    >
                                        Add To Cart
                                    </button>
                                </div>
                                <div className="flex flex-col space-y-1.5 w-full">
                                    <h3 className="text-black font-semibold text-base truncate">{product.name}</h3>
                                    <div className="flex items-center space-x-3">
                                        <span className="text-[#DB4444] font-semibold text-base">${product.price}</span>
                                        <span className="text-gray-400 font-semibold text-base line-through">${product.oldPrice || 160}</span>
                                    </div>
                                    <div className="flex items-center space-x-1.5 pt-1">
                                        <div className="flex text-[#FFAD33] space-x-0.5">
                                            <Star className="w-4 h-4 fill-current" />
                                            <Star className="w-4 h-4 fill-current" />
                                            <Star className="w-4 h-4 fill-current" />
                                            <Star className="w-4 h-4 fill-current" />
                                            <Star className="w-4 h-4 fill-current opacity-50" />
                                        </div>
                                        <span className="text-gray-500 text-sm font-semibold ml-1">({product.reviews || 88})</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-14 text-center">
                        <button className="bg-[#DB4444] hover:bg-red-600 text-white font-medium text-base py-4 px-12 rounded-[4px] transition-colors">
                            View All Products
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};