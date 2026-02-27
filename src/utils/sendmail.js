import { transporter } from "../services/email.service.js";
import path from 'path';
import ejs from 'ejs';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const orderConfirmationEmail = async (email, name, orderDetails) => {
    try{
        
        const template = path.join(__dirname, '../views/email/orderConfirmation.ejs');

        const html = await ejs.renderFile(template, { email, name, orderDetails });

        await transporter.sendMail({
            from: `Chuk's Kitchen <${process.env.EMAIL_FROM || 'chuksKitchen@yahoo.com'}>`,
            to: email,
            subject: 'Order Confirmation - Chuks Kitchen',
            html
        });
    }catch(error){
        console.error('Error sending booking confirmation email:', error);
        throw new Error('Failed to send booking confirmation email');
    }
};

export const emailOtp = async (mailOptions, otp) => {
    try{
        const template = path.join(__dirname, '../views/email/emailOtp.ejs');
        const html = await ejs.renderFile(template, { email: mailOptions.to, otp: String(otp) });

        await transporter.sendMail({
            from: `Chuk's Kitchen <${process.env.EMAIL_FROM || 'chuksKitchen@yahoo.com'}>`,
            to: mailOptions.to,
            subject: mailOptions.subject,
            html
        });
        // console.log('OTP email sent successfully to', mailOptions.to);  debug ref
        // console.log('OTP email content:', html);
    }catch(error){
        console.error('Error sending OTP email:', error);
        throw new Error('Failed to send OTP email');
    }
};