import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import dotenv from 'dotenv';

dotenv.config();

let mongoServer: MongoMemoryServer;

export const connect = async () => {
  if (process.env.NODE_ENV === 'test') {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
  } else {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/smartbiz-pos';
    await mongoose.connect(mongoUri);
  }
  console.log('MongoDB connected successfully');
  
  // Create default admin user
  const { createDefaultAdmin } = require('./defaultAdmin');
  await createDefaultAdmin();
};

export const disconnect = async () => {
  try {
    await mongoose.disconnect();
    if (process.env.NODE_ENV === 'test' && mongoServer) {
      await mongoServer.stop();
    }
    console.log('MongoDB disconnected successfully');
  } catch (error) {
    console.error('MongoDB disconnect error:', error);
    throw error;
  }
};
