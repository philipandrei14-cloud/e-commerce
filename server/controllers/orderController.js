import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  const order = await Order.create({ ...req.body, userId: req.user.id });
  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};
