
import jwt from 'jsonwebtoken'


export const generateToken = (userId) => {
    const expiresIn = process.env.JWT_EXPIRES_IN || process.env.JWT_EXPIRE || '7d';
    return jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        {
            expiresIn,
        }
    );
}


export const verifyToken = (token) => 
{
    try {
         return jwt.verify(token,process.env.JWT_SECRET)
    } catch (error) {
        throw new Error('invalid or expired token')
    }
}

