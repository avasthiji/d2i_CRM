import { BaseService } from '../../core/BaseService';
import { Organization, IOrganization } from './organization.model';

export class OrganizationService extends BaseService<IOrganization> {
  constructor() {
    super(Organization);
  }

  async findByCode(code: string): Promise<IOrganization | null> {
    return await this.findOne({ code: code.toUpperCase() });
  }

  async addModule(organizationId: string, module: string): Promise<IOrganization | null> {
    const org = await this.findById(organizationId);
    
    if (!org) {
      return null;
    }

    if (!org.modules.includes(module)) {
      org.modules.push(module);
      await org.save();
    }

    return org;
  }

  async removeModule(organizationId: string, module: string): Promise<IOrganization | null> {
    const org = await this.findById(organizationId);
    
    if (!org) {
      return null;
    }

    org.modules = org.modules.filter(m => m !== module);
    await org.save();

    return org;
  }
}

