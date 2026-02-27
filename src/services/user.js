import bcrypt from 'bcrypt';
import { generateToken } from '../utils/token.js';
import customer from '../model/user.js';
import { sendOtpVerificalEmail } from '../verifications/otpVerify.js';
import mongoose from 'mongoose';

export const registerUser = async (req, res) => {
    try{
        const { name, email, phone, password, referralCode } = req.body;

        const existUser = await customer.findOne({ email });

        if(existUser){
            return res.status(400).json({status: false, message: 'User already exists' });
        };

        const newUser = await customer.create({
            name,
            email,
            phone,
            password,
            referralCode
        });

        const token = generateToken(newUser);

        return res.status(201).json({ 
            status: true,
            message: 'User registered successfully', 
            user: newUser.toJSON(),
            token
        });
    }catch(error){
        return res.status(503).json({status: false, message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try{
        const { email, password } = req.body;

        const existUser = await customer.findOne({ email });

        if(!existUser){
            return res.status(400).json({ message: 'Invalid email or password' });
        };

        const isMatch = await bcrypt.compare(password, existUser.password);

        if(!isMatch){
            return res.status(400).json({ message: 'Invalid email or password' });
        };

        const token = generateToken(existUser);

        res.status(200).json({ 
            status: true,
            message: 'Login successful',
            token: token
        });

        await user.findByIdAndUpdate(existUser.userId, { lastLogin: Date.now() });
    }catch(error){
        return res.status(500)
        .json({
            status: false,
            message: error.message || 'Server Error'
        })
    }
};

export const logOutUser = async (req, res) => {
    try{
        const { _id } = req.params;

        if(!mongoose.Types.ObjectId.isValid(_id)) {
            return res.status(401)
            .json({
                status: false,
                message: 'Not authorized'
            });
        };

        const exist = await customer.findById(_id);

        if(!exist){
            return res.status(401)
            .json({
                status: false,
                message: "User Not Found"
            })
        }

        return res.status(200).json({ 
            status: true,
            message: 'Logged out successfully',
            exist
        });

    }catch(error){
        return res.status(500).json({
            status: false,
            message: error.message });
    }
};