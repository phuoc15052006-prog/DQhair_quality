import mongoose from 'mongoose';

async function test() {
  const uri1 = 'mongodb+srv://admin_db_user:dqhair%401234@cluster0.uyw9mmz.mongodb.net/dqhair?appName=Cluster0';
  const uri2 = 'mongodb+srv://admin_db_user:dqhair1234@cluster0.uyw9mmz.mongodb.net/dqhair?appName=Cluster0';
  
  console.log('Testing URI 1...');
  try {
    await mongoose.connect(uri1);
    console.log('URI 1 SUCCESS');
    process.exit(0);
  } catch (e: any) {
    console.log('URI 1 FAILED:', e.message);
  }

  console.log('Testing URI 2...');
  try {
    await mongoose.connect(uri2);
    console.log('URI 2 SUCCESS');
    process.exit(0);
  } catch (e: any) {
    console.log('URI 2 FAILED:', e.message);
  }
  process.exit(1);
}
test();
