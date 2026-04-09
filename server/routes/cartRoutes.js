import express from 'express';
import { getCart, upsertCart } from '../controllers/cartController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getCart);
router.put('/', protect, upsertCart);

export default router;
