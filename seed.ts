import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from './server/models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://admin_db_user:dqhair1234@cluster0.uyw9mmz.mongodb.net/dqhair?appName=Cluster0';

const seedProducts = [
  {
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

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(seedProducts);
    console.log('Seeded products successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seed();
