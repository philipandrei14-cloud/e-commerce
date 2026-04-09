import Cart from '../models/Cart.js';

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
  res.json(cart || { userId: req.user.id, items: [] });
};

export const upsertCart = async (req, res) => {
  const cart = await Cart.findOneAndUpdate(
    { userId: req.user.id },
    { items: req.body.items },
    { new: true, upsert: true }
  );
  res.json(cart);
};
