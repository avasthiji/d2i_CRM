import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { BaseService } from './BaseService';
import { ResponseHandler } from './ResponseHandler';
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../config/constants';
import { QueryOptions } from './QueryBuilder';

export abstract class BaseController<T> {
  protected service: BaseService<any>;

  constructor(service: BaseService<any>) {
    this.service = service;
  }

  create = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const data = req.body;
    
    // Add audit fields
    if (req.user) {
      data.createdBy = req.user.userId;
      data.updatedBy = req.user.userId;
    }

    const result = await this.service.create(data);
    
    ResponseHandler.created(res, result, SUCCESS_MESSAGES.CREATED);
  });

  getAll = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const options: QueryOptions = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      sortBy: (req.query.sortBy as string) || 'createdAt',
      order: (req.query.order as 'asc' | 'desc') || 'desc',
      search: req.query.search as string,
      searchFields: this.getSearchFields(),
      filters: this.getFilters(req.query),
      populate: this.getPopulateFields(),
    };

    const result = await this.service.findAll(options);
    
    ResponseHandler.success(
      res,
      result.data,
      'Retrieved successfully',
      200,
      {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      }
    );
  });

  getById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.service.findById(id);

    if (!result) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    ResponseHandler.success(res, result, 'Retrieved successfully');
  });

  update = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const data = req.body;

    // Add audit fields
    if (req.user) {
      data.updatedBy = req.user.userId;
    }

    const result = await this.service.update(id, data);

    if (!result) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    ResponseHandler.success(res, result, SUCCESS_MESSAGES.UPDATED);
  });

  delete = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const result = await this.service.softDelete(id);

    if (!result) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    ResponseHandler.success(res, null, SUCCESS_MESSAGES.DELETED);
  });

  // Override these methods in child controllers for custom behavior
  protected getSearchFields(): string[] {
    return [];
  }

  protected getPopulateFields(): string[] {
    return [];
  }

  protected getFilters(query: any): Record<string, any> {
    const filters: Record<string, any> = {};
    
    // Remove pagination and search params
    const { page, limit, sortBy, order, search, ...rest } = query;
    
    return rest;
  }
}

