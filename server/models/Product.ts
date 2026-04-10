import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  images: [{ type: String }], // Array of image URLs
  category: { type: String, required: true },
  stock: { type: Number, required: true, default: 0 },
  options: [{
    name: String, // e.g., 'Length', 'Texture'
    values: [String] // e.g., ['10 inch', '12 inch'], ['Straight', 'Wavy']
  }]
}, { timestamps: true });

export const Product = mongoose.model('Product', productSchema);
