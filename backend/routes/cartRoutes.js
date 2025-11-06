import express from 'express';
import { addItemToCart, removeItemFromCart, getCartItems, checkout } from '../controllers/cartController.js';

const router = express.Router();

router.post('/', addItemToCart);
router.delete('/:id', removeItemFromCart);
router.get('/', getCartItems);
router.post('/checkout', checkout);

export default router;