import { User } from '../modules/user/user.model';
import { Organization } from '../modules/organization/organization.model';
import { hashPassword } from '../utils/encryption.util';
import { ROLES } from '../config/constants';
import { logger } from '../utils/logger.util';

export const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});

    const organizations = await Organization.find();

    if (organizations.length === 0) {
      throw new Error('No organizations found. Please seed organizations first.');
    }

    const hashedPassword = await hashPassword('SuperAdmin@123');
    const hashedAdminPassword = await hashPassword('Admin@123');
    const hashedUserPassword = await hashPassword('User@123');

    const users = [
      // SuperAdmin (no organization)
      {
        email: 'superadmin@system.com',
        password: hashedPassword,
        firstName: 'Super',
        lastName: 'Admin',
        role: ROLES.SUPERADMIN,
        isActive: true,
        phone: '9999999999',
        department: 'IT Administration',
      },
      
      // Admins for each organization
      {
        email: 'admin@techcorp.com',
        password: hashedAdminPassword,
        firstName: 'John',
        lastName: 'Doe',
        role: ROLES.ADMIN,
        isActive: true,
        organizationId: organizations[0]._id,
        phone: '9876543210',
        department: 'Administration',
      },
      {
        email: 'admin@businesssolutions.com',
        password: hashedAdminPassword,
        firstName: 'Jane',
        lastName: 'Smith',
        role: ROLES.ADMIN,
        isActive: true,
        organizationId: organizations[1]._id,
        phone: '9876543211',
        department: 'HR',
      },
      {
        email: 'admin@startuphub.com',
        password: hashedAdminPassword,
        firstName: 'Mike',
        lastName: 'Johnson',
        role: ROLES.ADMIN,
        isActive: true,
        organizationId: organizations[2]._id,
        phone: '9876543212',
        department: 'Operations',
      },
      
      // Regular users
      {
        email: 'user1@techcorp.com',
        password: hashedUserPassword,
        firstName: 'Alice',
        lastName: 'Williams',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[0]._id,
        phone: '9123456781',
        department: 'Engineering',
      },
      {
        email: 'user2@techcorp.com',
        password: hashedUserPassword,
        firstName: 'Bob',
        lastName: 'Brown',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[0]._id,
        phone: '9123456782',
        department: 'Engineering',
      },
      {
        email: 'user3@techcorp.com',
        password: hashedUserPassword,
        firstName: 'Charlie',
        lastName: 'Davis',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[0]._id,
        phone: '9123456783',
        department: 'Sales',
      },
      {
        email: 'user1@businesssolutions.com',
        password: hashedUserPassword,
        firstName: 'Diana',
        lastName: 'Evans',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[1]._id,
        phone: '9123456784',
        department: 'Marketing',
      },
      {
        email: 'user2@businesssolutions.com',
        password: hashedUserPassword,
        firstName: 'Edward',
        lastName: 'Foster',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[1]._id,
        phone: '9123456785',
        department: 'Finance',
      },
      {
        email: 'user3@businesssolutions.com',
        password: hashedUserPassword,
        firstName: 'Fiona',
        lastName: 'Garcia',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[1]._id,
        phone: '9123456786',
        department: 'Operations',
      },
      {
        email: 'user1@startuphub.com',
        password: hashedUserPassword,
        firstName: 'George',
        lastName: 'Harris',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[2]._id,
        phone: '9123456787',
        department: 'Product',
      },
      {
        email: 'user2@startuphub.com',
        password: hashedUserPassword,
        firstName: 'Hannah',
        lastName: 'Irving',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[2]._id,
        phone: '9123456788',
        department: 'Design',
      },
      {
        email: 'user3@startuphub.com',
        password: hashedUserPassword,
        firstName: 'Ian',
        lastName: 'Jackson',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[2]._id,
        phone: '9123456789',
        department: 'Engineering',
      },
      {
        email: 'user4@startuphub.com',
        password: hashedUserPassword,
        firstName: 'Julia',
        lastName: 'King',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[2]._id,
        phone: '9123456790',
        department: 'Marketing',
      },
      {
        email: 'user5@techcorp.com',
        password: hashedUserPassword,
        firstName: 'Kevin',
        lastName: 'Lopez',
        role: ROLES.USER,
        isActive: true,
        organizationId: organizations[0]._id,
        phone: '9123456791',
        department: 'Support',
      },
    ];

    const createdUsers = await User.insertMany(users);
    logger.info(`✓ Created ${createdUsers.length} users`);

    // Log credentials
    logger.info('\n=== LOGIN CREDENTIALS ===');
    logger.info('SuperAdmin: superadmin@system.com / SuperAdmin@123');
    logger.info('Admin: admin@techcorp.com / Admin@123');
    logger.info('Admin: admin@businesssolutions.com / Admin@123');
    logger.info('Admin: admin@startuphub.com / Admin@123');
    logger.info('User: user1@techcorp.com / User@123');
    logger.info('========================\n');

    return createdUsers;
  } catch (error) {
    logger.error('Error seeding users:', error);
    throw error;
  }
};

