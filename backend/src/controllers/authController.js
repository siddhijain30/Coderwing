const User = require("../models/usermodel");
const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");

// Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // SIMPLE PLAIN TEXT CHECK
        // Just compare the strings directly
        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Success logic
        const token = generateToken(user);
        res.status(200).json({ message: "Login successful", token });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

const register = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Note: Ensure your User model hashes the password in a .pre('save') hook
        const user = await User.create({ email, password, role });

        const token = generateToken(user);

        res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({
            message: "Server error"
        });
    }
};

module.exports = { login, register };
