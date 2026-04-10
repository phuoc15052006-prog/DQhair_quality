import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  selectedOptions: { type: Map, of: String } // e.g., { 'Length': '10 inch', 'Texture': 'Straight' }
});

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid', 'shipped', 'completed', 'cancelled'], default: 'pending' },
  paymentMethod: { type: String, enum: ['COD', 'Bank Transfer', 'Stripe', 'PayPal'], required: true },
  shippingAddress: {
    fullName: String,
    address: String,
    city: String,
    country: String,
    zipCode: String,
    phone: String
  }
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);
