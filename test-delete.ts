import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Product } from './server/models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://admin_db_user:dqhair1234@cluster0.uyw9mmz.mongodb.net/dqhair?appName=Cluster0';

async function testDelete() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const product = new Product({
      name: 'Test Product to Delete',
      price: 10,
      description: 'Test',
      category: 'test',
      stock: 5
    });
    await product.save();
    console.log('Created product:', product._id);

    const deleted = await Product.findByIdAndDelete(product._id);
    console.log('Deleted product:', deleted ? 'Success' : 'Failed');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testDelete();
