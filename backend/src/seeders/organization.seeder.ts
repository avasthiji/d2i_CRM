import { Organization } from '../modules/organization/organization.model';
import { MODULES, SUBSCRIPTION_TYPES } from '../config/constants';
import { logger } from '../utils/logger.util';

export const seedOrganizations = async () => {
  try {
    // Clear existing organizations
    await Organization.deleteMany({});

    const organizations = [
      {
        name: 'Tech Corp',
        code: 'TECHCORP',
        domain: 'techcorp.com',
        subscriptionType: SUBSCRIPTION_TYPES.ENTERPRISE,
        modules: [MODULES.TENDER, MODULES.LEAVE, MODULES.REIMBURSEMENT],
        settings: {
          timezone: 'UTC',
          dateFormat: 'DD/MM/YYYY',
        },
        isActive: true,
      },
      {
        name: 'Business Solutions Inc',
        code: 'BSOL',
        domain: 'businesssolutions.com',
        subscriptionType: SUBSCRIPTION_TYPES.PREMIUM,
        modules: [MODULES.LEAVE, MODULES.REIMBURSEMENT],
        settings: {
          timezone: 'UTC',
          dateFormat: 'MM/DD/YYYY',
        },
        isActive: true,
      },
      {
        name: 'Startup Hub',
        code: 'STARTUP',
        domain: 'startuphub.com',
        subscriptionType: SUBSCRIPTION_TYPES.BASIC,
        modules: [MODULES.LEAVE],
        settings: {
          timezone: 'UTC',
          dateFormat: 'YYYY-MM-DD',
        },
        isActive: true,
      },
    ];

    const createdOrgs = await Organization.insertMany(organizations);
    logger.info(`✓ Created ${createdOrgs.length} organizations`);
    
    return createdOrgs;
  } catch (error) {
    logger.error('Error seeding organizations:', error);
    throw error;
  }
};

