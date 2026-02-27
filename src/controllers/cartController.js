import cart from '../model/cart.js';
import food from '../model/food.js';

export const addToCart = async (req, res) => {
    try {
        if (req.user?.role !== 'customer') {
            return res.status(403).json({
                status: false,
                message: "Only customers can add to cart"
            });
        }

        const { foodId, quantity = 0 } = req.body;

        // Check food exists
        const foodItem = await food.findById(foodId);
        if (!foodItem) {
            return res.status(404).json({
                status: false,
                message: 'Food not found'
            });
        }

        // Check food is available
        if (!foodItem.isAvailable) {
            return res.status(400).json({
                status: false,
                message: `${foodItem.foodName} is no longer available`
            });
        }

        // Find existing cart OR create a new one
        let customer = await cart.findOne({ userId: req.user._id });

        if (!customer) {
            customer = await cart.create({
                userId: req.user._id,
                items: [],
                total: 0
            });
        }

        // If food already in cart, increase quantity
        const itemExist = customer.items.find(
            item => item.food === foodId
        );

        if (itemExist) {
            itemExist.quantity += quantity;
        } else {
            customer.items.push({
                food: foodId,
                quantity: quantity,
                price: foodItem.price
            });
        }

        // Recalculate total correctly
        customer.total = customer.items.reduce(
            (acc, item) => acc + item.price * item.quantity, 0  
        );

        await customer.save();  

        return res.status(200).json({
            status: true,
            message: 'Item added to cart',
            data: customer
        });

    } catch (error) {
        return res.status(503).json({
            status: false,
            message: error.message
        });
    }
};
export const clearCart = async (req, res) => {
    try{
        const userId = req.user._id;

        const user = await cart.findById(userId);

        if(!user){
            return res.status(404).json({
                status: false,
                message: 'No Cart'
            })
        };

        user.items = [];
        await user.save();

        return res.status(200).json({
            status: true,
            message: ' Cart cleared succesfully',
            data: user.toJSON()
        })
    }catch(error){
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}