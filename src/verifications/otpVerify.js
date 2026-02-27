import bcrypt from 'bcrypt';
import generateOtp from '../utils/generateOtp.js';
import { emailOtp } from '../utils/sendmail.js';
import otps from '../model/otp.js';
import customer from '../model/user.js';

export const sendOtpVerificalEmail = async (req, res) => {
    try{
        const { _id, email } = req.body;

        const otp = generateOtp();

        const mailOptions = {
            from: `Chuk's Kitchen <${process.env.EMAIL_FROM || 'chuksKitchen@yahoo.com'}>`,
            to: email,
            subject: 'Your OTP Code - Chuks Kitchen',
            html: `Your OTP code is ${otp}. It will expire in 10 minutes.`
        };

        const salt = await bcrypt.genSalt(10);

        const hashed = await bcrypt.hash(String(otp), salt);

        const otpData = await otps.create({
            userId: _id,
            otp: hashed,
            createdAt: Date.now(),
            expiresAt: Date.now() + 10 * 60 * 100000
        });

        await emailOtp(mailOptions, otp);

        return res.status(200).json({ 
            status: true,
            message: 'OTP sent to email',
            otpData 
        });

    }catch(error){
        return res.status(500).json({ message: error.message });
    }
};

export const verifyOtp = async (req, res) => {
    try{
        const { email, otp } = req.body;

        const user = await customer.findOne({ email });

        if(!user){
            return res.status(400).json({ message: 'User not found' });
        }

        const existOtp = await otps.findOne({ userId: user._id });
        if(!existOtp){
            return res.status(400).json({ message: 'OTP not found' });
        }

        const isValid = await bcrypt.compare(String(otp), existOtp.otp);
        if(!isValid){
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        user.isVerified = true;
        await user.save();

        if(existOtp.expiresAt < Date.now()){
            await otps.deleteOne({ _id: existOtp._id });
            return res.status(400).json({ message: 'OTP expired' });
        }

        await otps.deleteOne({ _id: existOtp._id });

        return res.status(200).json({ message: 'OTP verified successfully', user: user.toJSON() });
    }catch(error){
        return res.status(500).json({ message: error.message });
    }
};