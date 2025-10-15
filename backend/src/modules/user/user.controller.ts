import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { BaseController } from '../../core/BaseController';
import { UserService } from './user.service';
import { ResponseHandler } from '../../core/ResponseHandler';
import { ERROR_MESSAGES, SUCCESS_MESSAGES, ROLES } from '../../config/constants';

export class UserController extends BaseController<any> {
  private userService: UserService;

  constructor() {
    const userService = new UserService();
    super(userService);
    this.userService = userService;
  }

  protected getSearchFields(): string[] {
    return ['firstName', 'lastName', 'email', 'department'];
  }

  protected getPopulateFields(): string[] {
    return ['organizationId', 'createdBy', 'updatedBy'];
  }

  protected getFilters(query: any): Record<string, any> {
    const filters = super.getFilters(query);

    // Filter by role
    if (query.role) {
      filters.role = query.role;
    }

    // Filter by organization
    if (query.organizationId) {
      filters.organizationId = query.organizationId;
    }

    // Filter by active status
    if (query.isActive !== undefined) {
      filters.isActive = query.isActive === 'true';
    }

    return filters;
  }

  // Override getAll to implement role-based filtering
  getAll = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    // If user is not superadmin, filter by their organization
    if (req.user && req.user.role !== ROLES.SUPERADMIN) {
      req.query.organizationId = req.user.organizationId;
    }

    // Call parent method logic directly
    const options = {
      page: parseInt(req.query.page as string) || 1,
      limit: parseInt(req.query.limit as string) || 10,
      sortBy: (req.query.sortBy as string) || 'createdAt',
      order: (req.query.order as 'asc' | 'desc') || 'desc',
      search: req.query.search as string,
      searchFields: this.getSearchFields(),
      filters: this.getFilters(req.query),
      populate: this.getPopulateFields(),
    };

    const result = await this.userService.findAll(options);
    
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

  // Get current user profile
  getProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
      return;
    }

    const user = await this.userService.findById(req.user.userId);

    if (!user) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    ResponseHandler.success(res, user, 'Profile retrieved successfully');
  });

  // Update current user profile
  updateProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
      return;
    }

    // Remove sensitive fields that shouldn't be updated through profile
    delete req.body.password;
    delete req.body.role;
    delete req.body.isActive;
    delete req.body.isDeleted;

    const user = await this.userService.update(req.user.userId, req.body);

    if (!user) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    ResponseHandler.success(res, user, SUCCESS_MESSAGES.UPDATED);
  });

  // Change password
  changePassword = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
      return;
    }

    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const User = this.userService['model'];
    const user = await User.findById(req.user.userId).select('+password');

    if (!user) {
      ResponseHandler.notFound(res, ERROR_MESSAGES.NOT_FOUND);
      return;
    }

    // Verify current password
    const { comparePassword } = await import('../../utils/encryption.util');
    const isValid = await comparePassword(currentPassword, user.password);

    if (!isValid) {
      ResponseHandler.badRequest(res, 'Current password is incorrect');
      return;
    }

    // Update password
    await this.userService.updatePassword(req.user.userId, newPassword);

    ResponseHandler.success(res, null, 'Password changed successfully');
  });
}

