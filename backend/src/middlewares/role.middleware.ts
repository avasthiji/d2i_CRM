import { Request, Response, NextFunction } from 'express';
import { ResponseHandler } from '../core/ResponseHandler';
import { ERROR_MESSAGES } from '../config/constants';

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
    }

    if (!roles.includes(req.user.role)) {
      return ResponseHandler.forbidden(res, ERROR_MESSAGES.FORBIDDEN);
    }

    next();
  };
};

// Check if user belongs to organization
export const checkOrganization = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
  }

  const organizationId = req.params.organizationId || req.body.organizationId;

  // SuperAdmin can access all organizations
  if (req.user.role === 'superadmin') {
    return next();
  }

  // Check if user belongs to the organization
  if (req.user.organizationId !== organizationId) {
    return ResponseHandler.forbidden(res, ERROR_MESSAGES.FORBIDDEN);
  }

  next();
};

