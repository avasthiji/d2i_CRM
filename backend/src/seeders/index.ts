import { connectDB } from '../config/database';
import { logger } from '../utils/logger.util';
import { seedOrganizations } from './organization.seeder';
import { seedUsers } from './user.seeder';
import mongoose from 'mongoose';

async function seedDatabase() {
  try {
    logger.info('Starting database seeding...\n');

    // Connect to database
    await connectDB();

    // Seed organizations
    logger.info('Seeding organizations...');
    await seedOrganizations();

    // Seed users
    logger.info('Seeding users...');
    await seedUsers();

    logger.info('\n✓ Database seeding completed successfully!');
    
    // Close connection
    await mongoose.connection.close();
    logger.info('Database connection closed');
    
    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seedDatabase();

