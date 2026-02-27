import express from 'express';
import { protectAdmin, protectUser } from '../middlewares/auth.middleware.js';
import { adminOnly } from '../middlewares/rolecheck.js';
import { addFood, updateFood } from '../controllers/foodController.js';
import { validateFood } from '../validators/foodValidator.js';

const router = express.Router();

// Chuk's kitchen list Food available
router.post('/post', protectAdmin, adminOnly, validateFood, addFood);

// Chuk's kitchen update food status if available
router.put('/update-food', protectAdmin, adminOnly, validateFood, updateFood);

export default router;