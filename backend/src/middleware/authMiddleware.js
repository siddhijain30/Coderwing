const User = require("../models/usermodel");
const jwt = require("jsonwebtoken");

exports.protect = async (req, res, next) => {
    let token;

    // 1. Check if token exists in headers
    if (req.headers.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
        // 2. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Find user and exclude password from the object for security
        const user = await User.findById(decoded.id).select("-password");

        // 4. Check if user actually exists 
        if (!user) {
            return res.status(401).json({
                message: "User no longer exists"
            });
        }

        // 5. Assign user to request object
        req.user = user; 

        next();
    } catch (err) {
        console.error("Auth Middleware Error:", err.message);
        if (err.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }
        return res.status(401).json({ message: "Invalid token" });
    }
};