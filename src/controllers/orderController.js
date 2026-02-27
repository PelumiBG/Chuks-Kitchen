import Order from '../model/order.js';
import cart from '../model/cart.js';
import { orderConfirmationEmail } from '../utils/sendmail.js';

export const placeOrder = async (req, res) => {
    try{
        const { items, status } = req.body;

        if(req.user?.role !== 'customer'){
            return res.status(401)
            .json({
                status: false, message: 'Customer shoukd place Order'
            });
        };
        const customerCart = await cart.findOne({ userId : req.user._id}).populate('items.food');

        if(!customerCart || customerCart.length === 0){
            return res.status(400).json({
                status: false, message: 'Your cart is empty'
            })
        };

        for(const item of items) {
            if(!item.food.isAvailable){
                return res.status(400).json({
                    status: false,
                    message: `${item.food.foodName} is no longer available`
                })
            }
        };

        const orderItems = customerCart.items.map(item => ({
            name: item.food.foodName,
            price: item.price,
            quantity: item.quantity
        }))

        const place = await Order.create({
            name: req.user.name,
            items: orderItems,
            order: orderItems,
            totalPrice: customerCart.total,
            status: status || 'pending',
            orderId: req.user._id,
            email: req.user.email
        });

        await orderConfirmationEmail({...place.toObject(), email: req.user.email})

        await cart.findOneAndDelete({ userId: req.user._id});

        return res.status(201)
        .json({
            status: true,
            message: 'Ordered successfully',
            data: place
        })
    }catch(error){
        return res.status(503)
        .json({
            status: false,
            message: error.message || 'Server Error'
        })
    }
};

export const updateOrder = async (req, res) => {
    try{
        if(req.user?.role !== 'admin'){
            return res.status(401)
            .json({
                status: false,
                message: 'Chuks\'s team can only update Order'
            })
        };

        const { orderId } = req.params;
        const { status } = req.body;

        const validStatus = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled'];

        if(!validStatus.includes(status)){
            return res.status(400)
            .json({
                status: false,
                message: 'Invalid status'
            })
        };

        const check = await Order.findById(orderId);

        if(!check){
            return res.status(404).json({
                status: false,
                message: 'Order Not Found'
            })
        };

        const update = await Order.findByIdAndUpdate(orderId, { status}, {new : true});

        return res.status(200).json({
            status: true,
            message: 'Order Updated',
            data: update.toJSON()
        })

    }catch(error){
        return res.status(503)
        .json({
            status: false, message: error.message || 'Server Error'
        })
    }
};

export const getAllOrder = async (req, res) => {
  try{
    if(req.user?.role !== 'admin'){
        return res.status(401).json({
            status: false,
            message: ' Not authorized'
        })
    }
    
    const { page, limit, status, orderId } = req.query;

    const query = {};

    if(orderId) query.order = orderId;
    if(status) query.status = {
      $regex: status,
      $options: 'i'
    };

    const result = await paginate(order, query, {page, limit});

    return res.status(200).json(...result)

  }catch(err){
    res.status(403).json({
      status: false || 'Can\'t connect to server',
      message:err.message
    })
  }
};

export const getSingleOrder = async(req, res) => {
    try{
        const { orderId } = req.params;

        const order = await Order.findById(orderId);

        if(!order){
            return res.status(404).json({
                status: false,
                message: 'Order Not Found'
            })
        };

        return res.status(200).json({
            status: true,
            message: 'Order Fetched Successfully',
            data: order.toJson()
        })
    }catch(error){
        return res.status(500).json({
            status: false,
            message: error.message || 'Server Error'
        })
    }
}

export const cancelOrder = async (req, res) => {
    try{
        const {orderId} = req.params;
        const {status} = req.body;

        if(!orderId){
            return res.status(400).json({
                status: false, message: 'OrderId is not Valid'
            });
        };

        const updateData = await order.findById(orderId);

        if(!updateData){
            return res.status(404).json({
                status: false,
                message: ' Order Not Found'
            })
        }

        if(!['admin','customer'].includes(req.user.role)){
            return res.status(403).json({
                status: false,
                message: ' Unathorized role selection'
            })
        };

        updateData.status = status || 'cancelled'

        await updateData.save();

        return res.status(200).json({
            status: true,
            message: ' Order cancelled Successfully',
            data: updateData
        })

    }catch(error){
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}