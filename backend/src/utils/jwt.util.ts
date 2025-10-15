import jwt, { SignOptions } from 'jsonwebtoken';
import { environment } from '../config/environment';

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  organizationId?: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, environment.jwtSecret, {
    expiresIn: environment.jwtExpiresIn as any,
  });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, environment.refreshTokenSecret, {
    expiresIn: environment.refreshTokenExpiresIn as any,
  });
};

export const verifyToken = (token: string): TokenPayload => {
  return jwt.verify(token, environment.jwtSecret) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, environment.refreshTokenSecret) as TokenPayload;
};

export const decodeToken = (token: string): TokenPayload | null => {
  return jwt.decode(token) as TokenPayload | null;
};

