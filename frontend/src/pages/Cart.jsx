import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Cart = () => {
    const { cart, removeFromCart } = useContext(CartContext);

    const items = cart?.items || [];
    const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + tax;

    if (items.length === 0) {
        return (
            <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white p-10 py-16 rounded-[2rem] shadow-xl text-center max-w-lg w-full transform transition-all border border-gray-100">
                    <div className="bg-indigo-50 w-28 h-28 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <ShoppingBag className="mx-auto h-14 w-14 text-indigo-500" />
                    </div>
                    <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Your cart is empty</h2>
                    <p className="text-gray-500 mb-10 text-lg">Looks like you haven't added any items to your cart yet.</p>
                    <Link to="/" className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-1">
                        Start Shopping <ArrowRight className="ml-2 h-6 w-6" />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-10 tracking-tight">Your Shopping Cart</h1>
                
                <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
                    <div className="lg:col-span-8">
                        <ul className="space-y-6">
                            {items.map((item) => (
                                <li key={item._id} className="flex py-8 px-6 sm:px-8 bg-white shadow-sm border border-gray-100 rounded-[2rem] hover:shadow-md transition-shadow">
                                    <div className="flex-shrink-0 w-32 h-32 border border-gray-100 rounded-2xl overflow-hidden sm:w-40 sm:h-40 bg-gray-50 p-4">
                                        <img
                                            src={item.product?.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"}
                                            alt={item.product?.name}
                                            className="w-full h-full object-contain mix-blend-multiply"
                                        />
                                    </div>

                                    <div className="ml-8 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start">
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    {item.product?.name}
                                                </h3>
                                                <p className="text-xl font-extrabold text-gray-900 ml-4">${item.product?.price.toFixed(2)}</p>
                                            </div>
                                            <p className="mt-2 text-sm text-gray-500 line-clamp-2 pr-10">{item.product?.description}</p>
                                        </div>
                                        <div className="mt-6 flex flex-1 items-end justify-between">
                                            <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                                <span className="text-sm text-gray-500 font-medium">Quantity</span>
                                                <span className="text-base font-bold text-gray-900">{item.quantity}</span>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(item.product._id)}
                                                className="text-sm font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-xl transition-colors flex items-center group"
                                            >
                                                <Trash2 className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-10 lg:mt-0 lg:col-span-4 bg-gray-900 text-white shadow-2xl rounded-[2rem] p-8 sticky top-28">
                        <h2 className="text-2xl font-extrabold mb-8">Order Summary</h2>
                        <dl className="space-y-6 text-base text-gray-300">
                            <div className="flex justify-between items-center pb-6 border-b border-gray-700/50">
                                <dt>Subtotal</dt>
                                <dd className="text-white font-medium">${subtotal.toFixed(2)}</dd>
                            </div>
                            <div className="flex justify-between items-center pb-6 border-b border-gray-700/50">
                                <dt>Shipping estimate</dt>
                                <dd className="text-green-400 font-bold tracking-wide uppercase text-sm">Free Delivery</dd>
                            </div>
                            <div className="flex justify-between items-center pb-6 border-b border-gray-700/50">
                                <dt>Tax estimate (8%)</dt>
                                <dd className="text-white font-medium">${tax.toFixed(2)}</dd>
                            </div>
                            <div className="flex justify-between items-center pt-2 pb-2 text-2xl font-extrabold text-white">
                                <dt>Total</dt>
                                <dd>${total.toFixed(2)}</dd>
                            </div>
                        </dl>

                        <div className="mt-10">
                            <button
                                type="button"
                                className="w-full bg-indigo-500 border border-transparent rounded-2xl shadow-lg py-4 px-4 text-lg font-extrabold text-white hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-all hover:-translate-y-1"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
