import express from 'express';
import { Product } from '../models/Product.js';
import { authMiddleware, adminMiddleware } from './auth.js';

const router = express.Router();

const mockProducts = [
  {
    _id: '1',
    name: 'Vietnamese Raw Bone Straight Bundle',
    price: 85.00,
    description: '100% raw Vietnamese human hair. Double drawn, thick from root to tip. Can be bleached to 613.',
    images: ['https://images.unsplash.com/photo-1605980776566-0486c3ac7617?q=80&w=800&auto=format&fit=crop'],
    category: 'bundle',
    stock: 100,
    options: [
      { name: 'Length', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch', '28 inch', '30 inch'] }
    ]
  },
  {
    _id: '2',
    name: 'HD Lace Frontal Wig 13x4 Body Wave',
    price: 250.00,
    description: 'Premium HD lace frontal wig. Pre-plucked hairline with baby hair. 180% density for a full, luxurious look.',
    images: ['https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=800&auto=format&fit=crop'],
    category: 'wig',
    stock: 50,
    options: [
      { name: 'Length', values: ['16 inch', '18 inch', '20 inch', '22 inch', '24 inch', '26 inch'] },
      { name: 'Density', values: ['150%', '180%', '200%'] }
    ]
  },
  {
    _id: '3',
    name: 'Raw Vietnamese Natural Wavy Closure 5x5',
    price: 65.00,
    description: 'Transparent lace closure. Natural wavy texture that blends perfectly with our raw bundles.',
    images: ['https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop'],
    category: 'closure',
    stock: 75,
    options: [
      { name: 'Length', values: ['12 inch', '14 inch', '16 inch', '18 inch', '20 inch'] }
    ]
  }
];

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create product (Admin)
router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update product (Admin)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
});

// Delete product (Admin)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({ message: 'Server error', error });
  }
});

export default router;
