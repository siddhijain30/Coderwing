import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // Added loading state to prevent flickering

    useEffect(() => {
        const initAuth = () => {
            const storedUser = localStorage.getItem("user");
            const token = localStorage.getItem("token");

            // 1. Check if data exists and isn't the literal string "undefined"
            if (storedUser && storedUser !== "undefined" && token) {
                try {
                    // 2. Safely parse the JSON
                    setUser(JSON.parse(storedUser));
                } catch (error) {
                    console.error("Auth context sync error:", error);
                    // 3. Clear corrupted data if parsing fails
                    localStorage.removeItem("user");
                    localStorage.removeItem("token");
                }
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = (userData, token) => {
        setUser(userData);
        // Stringify the object so it's valid JSON in storage
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", token);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {/* 4. Don't render children until we know if a user is logged in */}
            {!loading && children}
        </AuthContext.Provider>
    );
};