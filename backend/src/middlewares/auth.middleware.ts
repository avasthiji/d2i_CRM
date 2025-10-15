import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt.util';
import { ResponseHandler } from '../core/ResponseHandler';
import { ERROR_MESSAGES } from '../config/constants';
import { Session } from '../modules/session/session.model';

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
    }

    // Verify token
    const decoded = verifyToken(token);

    // Check if session exists and is active
    const session = await Session.findOne({
      token,
      userId: decoded.userId,
      isActive: true,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.TOKEN_EXPIRED);
    }

    // Update last activity
    session.lastActivity = new Date();
    await session.save();

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.TOKEN_EXPIRED);
    }
    if (error.name === 'JsonWebTokenError') {
      return ResponseHandler.unauthorized(res, ERROR_MESSAGES.INVALID_TOKEN);
    }
    return ResponseHandler.unauthorized(res, ERROR_MESSAGES.UNAUTHORIZED);
  }
};

export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      if (token) {
        const decoded = verifyToken(token);
        req.user = decoded;
      }
    }

    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};

