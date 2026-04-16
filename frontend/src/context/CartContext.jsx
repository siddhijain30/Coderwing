import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [cart, setCart] = useState({ items: [] });

    const fetchCart = async () => {
        if (user) {
            try {
                const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
                setCart(res.data);
            } catch (error) {
                console.error("Failed to fetch cart", error);
            }
        } else {
            setCart({ items: [] });
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            alert("Please login to add items to cart!");
            return;
        }
        try {
            await axios.post("http://localhost:5000/api/cart/add", {
                userId: user.id,
                productId,
                quantity
            });
            fetchCart();
        } catch (error) {
            console.error("Failed to add to cart", error);
        }
    };

    const removeFromCart = async (productId) => {
        if (!user) return;
        try {
            await axios.delete(`http://localhost:5000/api/cart/remove/${user.id}/${productId}`);
            fetchCart();
        } catch (error) {
            console.error("Failed to remove from cart", error);
        }
    };

    return (
        <CartContext.Provider value={{ cart, fetchCart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};
