import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true, default: 0 },
    sizes: [{ type: String }],
    images: [{ type: String }],
    isNewArrival: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    ratingAvg: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
