import jwt from 'jsonwebtoken';

export const generateToken = (user) => {
    if(!user) 
        throw new Error('User data is required to generate token');

    try{
        const payload = jwt.sign(
            { id: user.userId, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '2d'}
        );

        return payload;
    }catch(error){
        console.error('Error generating token:', error);
        throw new Error('Token generation failed');
    }
}