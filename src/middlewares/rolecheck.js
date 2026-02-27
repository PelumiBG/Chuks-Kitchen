export const adminOnly = (req, res, next) => {
    try{
        console.log('User Role: ', req.user?.role)
        if(req.user?.role === 'admin'){
            next();
        }else{
            res.status(403).json({status: false, message: 'Access denied, admin only' });
        }
    }catch(err){
        return res.status(500).json({status:false, message: 'Server error' });
    }
};

export const customerOnly = (req, res, next) => {
    try{
        if(req.user?.role === 'customer'){
            next();
        }else{
            res.status(403).json({ status: false, message: 'Access denied, customer only' });
        }
    }catch(err){
        return res.status(500).json({ status: false, message: 'Server error' });
    }
}