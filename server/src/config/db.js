import mongoose from 'mongoose';

export async function connectDB() {
  const url = process.env.MONGO_URL || 'mongodb://localhost:27017/safenet';
  try {
    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log('MongoDB connected:', url);
    return true;
  } catch (err) {
    console.warn('MongoDB unavailable, running without persistence:', err.message);
    return false;
  }
}
