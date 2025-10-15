import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.util';
import { ResponseHandler } from '../core/ResponseHandler';
import { HTTP_STATUS, ERROR_MESSAGES } from '../config/constants';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const errorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  let message = err.message || ERROR_MESSAGES.SERVER_ERROR;

  // Log error
  logger.error(`${statusCode} - ${message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
  logger.error(err.stack);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    statusCode = HTTP_STATUS.UNPROCESSABLE_ENTITY;
    message = ERROR_MESSAGES.VALIDATION_ERROR;
  }

  // Mongoose duplicate key error
  if (err.name === 'MongoError' && (err as any).code === 11000) {
    statusCode = HTTP_STATUS.CONFLICT;
    message = ERROR_MESSAGES.ALREADY_EXISTS;
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    message = 'Invalid ID format';
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    statusCode = HTTP_STATUS.UNAUTHORIZED;
    message = ERROR_MESSAGES.INVALID_TOKEN;
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = HTTP_STATUS.UNAUTHORIZED;
    message = ERROR_MESSAGES.TOKEN_EXPIRED;
  }

  return ResponseHandler.error(res, message, statusCode, err);
};

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  return ResponseHandler.notFound(res, `Route ${req.originalUrl} not found`);
};

