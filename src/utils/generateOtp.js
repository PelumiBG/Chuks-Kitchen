const generateOtp = () => {
    try{
        const otp = `${Math.floor(1000 + Math.random() * 9000)}`;
        return otp;
    }catch(error){
        console.error('Error generating OTP:', error);
        throw new Error('OTP generation failed');
    }
};

export default generateOtp;