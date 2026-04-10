import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './server/models/User.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://admin_db_user:dqhair1234@cluster0.uyw9mmz.mongodb.net/dqhair?appName=Cluster0';

async function promote() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const result = await User.updateMany({}, { role: 'admin' });
    console.log(`Updated ${result.modifiedCount} users to admin role.`);

    process.exit(0);
  } catch (error) {
    console.error('Error promoting users:', error);
    process.exit(1);
  }
}

promote();
