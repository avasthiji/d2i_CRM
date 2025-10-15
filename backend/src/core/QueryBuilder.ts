import { Model, Document, FilterQuery } from 'mongoose';

export interface QueryOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  search?: string;
  searchFields?: string[];
  filters?: Record<string, any>;
  populate?: string[];
  select?: string[];
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class QueryBuilder<T extends Document> {
  private query: any;
  private model: Model<T>;
  private options: QueryOptions;

  constructor(model: Model<T>, options: QueryOptions = {}) {
    this.model = model;
    this.options = options;
    this.query = model.find({ isDeleted: false } as FilterQuery<T>);
  }

  filter(filters: Record<string, any> = {}): this {
    const cleanFilters = { ...filters };
    
    // Remove pagination and sorting params
    delete cleanFilters.page;
    delete cleanFilters.limit;
    delete cleanFilters.sortBy;
    delete cleanFilters.order;
    delete cleanFilters.search;

    if (Object.keys(cleanFilters).length > 0) {
      this.query = this.query.find(cleanFilters);
    }

    return this;
  }

  search(searchTerm: string, fields: string[]): this {
    if (searchTerm && fields.length > 0) {
      const searchConditions = fields.map(field => ({
        [field]: { $regex: searchTerm, $options: 'i' }
      }));
      
      this.query = this.query.find({ $or: searchConditions });
    }

    return this;
  }

  sort(sortBy: string = 'createdAt', order: 'asc' | 'desc' = 'desc'): this {
    const sortOrder = order === 'asc' ? 1 : -1;
    this.query = this.query.sort({ [sortBy]: sortOrder });
    return this;
  }

  paginate(page: number = 1, limit: number = 10): this {
    const skip = (page - 1) * limit;
    this.query = this.query.skip(skip).limit(limit);
    return this;
  }

  populate(fields: string[]): this {
    if (fields && fields.length > 0) {
      fields.forEach(field => {
        this.query = this.query.populate(field);
      });
    }
    return this;
  }

  select(fields: string[]): this {
    if (fields && fields.length > 0) {
      this.query = this.query.select(fields.join(' '));
    }
    return this;
  }

  async exec(): Promise<T[]> {
    return await this.query.exec();
  }

  async count(): Promise<number> {
    const filters = this.query.getFilter();
    return await this.model.countDocuments(filters);
  }

  async paginated(): Promise<PaginatedResult<T>> {
    const page = this.options.page || 1;
    const limit = this.options.limit || 10;

    // Apply filters
    if (this.options.filters) {
      this.filter(this.options.filters);
    }

    // Apply search
    if (this.options.search && this.options.searchFields) {
      this.search(this.options.search, this.options.searchFields);
    }

    // Get total count before pagination
    const total = await this.count();

    // Apply sorting
    this.sort(this.options.sortBy, this.options.order);

    // Apply pagination
    this.paginate(page, limit);

    // Apply populate
    if (this.options.populate) {
      this.populate(this.options.populate);
    }

    // Apply select
    if (this.options.select) {
      this.select(this.options.select);
    }

    // Execute query
    const data = await this.exec();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}

