import express from 'express';
import { protectUser } from '../middlewares/auth.middleware.js';
import { customerOnly } from '../middlewares/rolecheck.js';
import { addToCart, clearCart } from '../controllers/cartController.js';

const router = express.Router();

router.post('/add', protectUser, customerOnly, addToCart);

router.delete('/clear', protectUser, customerOnly, clearCart);

export default router;