import mongoose from 'mongoose';

export const connect = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartbiz-pos';
  
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

export const disconnect = async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error('MongoDB disconnect error:', error);
  }
};
