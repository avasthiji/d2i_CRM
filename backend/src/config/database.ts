import mongoose from 'mongoose';
import { environment } from './environment';
import { logger } from '../utils/logger.util';

export const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(environment.mongoUri);
    
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    
    // Set up event listeners
    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });
    
    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      logger.info('MongoDB connection closed through app termination');
      process.exit(0);
    });
  } catch (error) {
    logger.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

