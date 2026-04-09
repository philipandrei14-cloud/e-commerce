import Product from '../models/Product.js';
import Review from '../models/Review.js';

export const getProducts = async (req, res) => {
  const { q, category, minPrice, maxPrice, size } = req.query;
  const query = {};
  if (q) query.name = { $regex: q, $options: 'i' };
  if (category) query.category = category;
  if (minPrice || maxPrice) query.price = { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) };
  if (size) query.sizes = size;

  const products = await Product.find(query).sort({ createdAt: -1 });
  res.json(products);
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const reviews = await Review.find({ productId: product._id }).populate('userId', 'name');
  res.json({ ...product.toObject(), reviews });
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
};

export const addReview = async (req, res) => {
  const review = await Review.create({ ...req.body, userId: req.user.id, productId: req.params.id });
  const reviews = await Review.find({ productId: req.params.id });
  const ratingAvg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  await Product.findByIdAndUpdate(req.params.id, { ratingAvg });
  res.status(201).json(review);
};
