import food from "../model/food.js";

export const addFood = async (req, res) => {
    try{
        if(req.user?.role !== 'admin'){
            console.log("User Role: ", req.user?.role); // debug ref
            return res.status(401)
            .json({
                status: false,
                message: 'Not Authorized'
            })
        };

        const { foodName, price, category, isAvailable } = req.body;

        const add = await food.create({
            foodName,
            price,
            category,
            isAvailable
        });

        return res.status(201)
        .json({
            status: true,
            message: 'Food listed Successfully',
            add
        })

    }catch(error){
        return res.status(503)
        .json({
            status: false,
            message: error.message
        })
    }
};

export const updateFood = async (req, res) => {
    try{
        if(req.user?.role !== 'admin'){
            console.log("User Role: ", req.user?.role); 
            return res.status(401)
            .json({
                status: false,
                message: 'Not Authorized'
            })
        };

        const { foodId } = req.params;

        const existFood = await food.findOne({ foodId });
        const { foodName, price, isAvailable } = req.body;

        if(!existFood){
            return res.status(404)
            .json({
                status: false,
                message: 'Food Not Found'
            })
        }

        const updateFood = await food.findByIdAndUpdate(food, {
            foodName: foodName || existFood.foodName,
            price: price || existFood.price,
            isAvailable: isAvailable === undefined? isAvailable: existFood.isAvailable
        }, {new: true});

        return res.status(200)
        .json({
            status: true,
            message: 'Food updated successfully',
            updateFood
        })

    }catch(error){
        return res.status(503)
        .json({
            status: false,
            message: error.message
        })
    }
}