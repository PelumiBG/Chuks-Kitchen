import express from 'express';
import { updateOrder, cancelOrder, placeOrder, getAllOrder, getSingleOrder } from '../controllers/orderController.js';
import { protectUser } from '../middlewares/auth.middleware.js';
import { validateOrder } from '../validators/orderValidator.js';
import { adminOnly, customerOnly } from '../middlewares/rolecheck.js';

const router = express.Router();

// Endpoint to post a food available 
router.post('/create', protectUser, validateOrder, placeOrder);

// Get all Order By Admin Only
router.get('/all', protectUser, adminOnly, getAllOrder);

// Get a single Order riute by Admin Only
router.get('/single-order', protectUser, adminOnly, getSingleOrder);

// Update oder status by Admin Only
router.patch('/update-status', protectUser, adminOnly, updateOrder);

// Admin cancel order
router.patch('/cancel-order', protectUser, adminOnly, cancelOrder);

// customer cancel their own order
router.patch('/cancel-order', protectUser, customerOnly, cancelOrder)

export default router;