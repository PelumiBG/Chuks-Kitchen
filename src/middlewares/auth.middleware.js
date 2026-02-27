import jwt from 'jsonwebtoken';
import customer from '../model/user.js';
import admin from '../admin/admin.js';

export const protectUser = async (req, res, next) => {
  let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];

            //Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await customer.findOne({id: decoded._id}).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: "User not found" });
            }

            next();
        }   catch (error) {
                console.log("Auth Header:", req.headers.authorization);
                return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Token not Detected" });
    }
};

export const protectAdmin = async (req, res, next) => {
  let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];

            //Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await admin.findOne({id: decoded._id}).select('-password');

            if (!req.user) {
                return res.status(401).json({ message: "User not found" });
            }

            next();
        }   catch (error) {
                console.log("Auth Header:", req.headers.authorization);
                return res.status(401).json({ message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Token not Detected" });
    }
};