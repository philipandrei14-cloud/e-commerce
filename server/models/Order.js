import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        name: String,
        price: Number,
        quantity: { type: Number, default: 1 },
        size: String,
        image: String
      }
    ],
    shippingAddress: {
      fullName: String,
      address: String,
      city: String,
      postalCode: String,
      country: String
    },
    paymentMethod: { type: String, default: 'Mock Card' },
    total: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'paid', 'shipped'], default: 'pending' }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
