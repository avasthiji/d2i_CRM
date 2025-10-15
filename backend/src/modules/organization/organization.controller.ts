import { BaseController } from '../../core/BaseController';
import { OrganizationService } from './organization.service';

export class OrganizationController extends BaseController<any> {
  constructor() {
    const organizationService = new OrganizationService();
    super(organizationService);
  }

  protected getSearchFields(): string[] {
    return ['name', 'code', 'domain'];
  }

  protected getFilters(query: any): Record<string, any> {
    const filters = super.getFilters(query);

    // Filter by subscription type
    if (query.subscriptionType) {
      filters.subscriptionType = query.subscriptionType;
    }

    // Filter by active status
    if (query.isActive !== undefined) {
      filters.isActive = query.isActive === 'true';
    }

    return filters;
  }
}

