import { Model, Document, FilterQuery } from 'mongoose';
import { QueryBuilder, QueryOptions, PaginatedResult } from './QueryBuilder';

export abstract class BaseService<T extends Document> {
  protected model: Model<T>;

  constructor(model: Model<T>) {
    this.model = model;
  }

  async create(data: Partial<T>): Promise<T> {
    const document = new this.model(data);
    return await document.save();
  }

  async findAll(options: QueryOptions = {}): Promise<PaginatedResult<T>> {
    const queryBuilder = new QueryBuilder<T>(this.model, options);
    return await queryBuilder.paginated();
  }

  async findById(id: string): Promise<T | null> {
    return await this.model.findOne({ 
      _id: id, 
      isDeleted: false 
    } as FilterQuery<T>);
  }

  async findOne(filter: FilterQuery<T>): Promise<T | null> {
    return await this.model.findOne({ 
      ...filter, 
      isDeleted: false 
    } as FilterQuery<T>);
  }

  async update(id: string, data: Partial<T>): Promise<T | null> {
    return await this.model.findOneAndUpdate(
      { _id: id, isDeleted: false } as FilterQuery<T>,
      { $set: data },
      { new: true, runValidators: true }
    );
  }

  async softDelete(id: string): Promise<boolean> {
    const result = await this.model.updateOne(
      { _id: id } as FilterQuery<T>,
      { $set: { isDeleted: true } }
    );
    return result.modifiedCount > 0;
  }

  async hardDelete(id: string): Promise<boolean> {
    const result = await this.model.deleteOne({ _id: id } as FilterQuery<T>);
    return result.deletedCount > 0;
  }

  async count(filter: FilterQuery<T> = {} as FilterQuery<T>): Promise<number> {
    return await this.model.countDocuments({ 
      ...filter, 
      isDeleted: false 
    } as FilterQuery<T>);
  }

  async exists(filter: FilterQuery<T>): Promise<boolean> {
    const count = await this.model.countDocuments({ 
      ...filter, 
      isDeleted: false 
    } as FilterQuery<T>);
    return count > 0;
  }
}

