import mongoose from "mongoose";

export const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "customer" },
    items: [
        {
            foodId: { type: mongoose.Schema.Types.ObjectId, ref: "food" },
            quantity: Number,
            price: Number
        }
    ],
    total: Number
}, { timestamps: true });

const cart = mongoose.model("cart", cartSchema);

export default cart;