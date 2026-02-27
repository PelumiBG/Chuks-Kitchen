import { registerUser, loginUser, logOutUser } from "../services/user.js";
import express from 'express';
import { protectUser } from "../middlewares/auth.middleware.js";
import { verifyOtp , sendOtpVerificalEmail} from "../verifications/otpVerify.js";
import {validateUser} from "../validators/userValidator.js";

const router = express.Router();

router.post('/register', validateUser, registerUser);

router.post('/login', protectUser, validateUser, loginUser);

router.get('/request-otp', protectUser, sendOtpVerificalEmail);

router.post('/verify-email', protectUser, verifyOtp);

router.post('/logout/:_id', protectUser, logOutUser);

export default router;