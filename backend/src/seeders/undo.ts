import { connectDB } from '../config/database';
import { logger } from '../utils/logger.util';
import { User } from '../modules/user/user.model';
import { Organization } from '../modules/organization/organization.model';
import { Session } from '../modules/session/session.model';
import mongoose from 'mongoose';

async function undoSeed() {
  try {
    logger.info('Starting database cleanup...\n');

    // Connect to database
    await connectDB();

    // Clear collections
    logger.info('Clearing sessions...');
    await Session.deleteMany({});
    logger.info('✓ Sessions cleared');

    logger.info('Clearing users...');
    await User.deleteMany({});
    logger.info('✓ Users cleared');

    logger.info('Clearing organizations...');
    await Organization.deleteMany({});
    logger.info('✓ Organizations cleared');

    logger.info('\n✓ Database cleanup completed successfully!');
    
    // Close connection
    await mongoose.connection.close();
    logger.info('Database connection closed');
    
    process.exit(0);
  } catch (error) {
    logger.error('Error cleaning database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

undoSeed();

