export const errorHandler = async (err, req, res, next) => {
    try{
        const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
        return res.status(statusCode).json({
            status: false,
            message: err.message || 'Server error'
        });
    }catch(error){
        console.error('Error in error handler middleware:', error);
        return res.status(500).json({ 
            status: false,
            message: error.message || 'Server error' });
    }
};