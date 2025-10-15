import { User, IUser } from '../user/user.model';
import { Session } from '../session/session.model';
import { hashPassword, comparePassword } from '../../utils/encryption.util';
import { generateToken, generateRefreshToken, verifyRefreshToken, TokenPayload } from '../../utils/jwt.util';
import { environment } from '../../config/environment';
import { ERROR_MESSAGES } from '../../config/constants';
import { LoginRequest, RegisterRequest, LoginResponse } from './auth.types';

export class AuthService {
  async login(data: LoginRequest, deviceInfo?: string, ipAddress?: string): Promise<LoginResponse> {
    // Find user by email (include password)
    const user = await User.findOne({ email: data.email, isDeleted: false }).select('+password');

    if (!user || !user.isActive) {
      throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    // Verify password
    const isPasswordValid = await comparePassword(data.password, user.password);

    if (!isPasswordValid) {
      throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
    }

    // Generate tokens
    const payload: TokenPayload = {
      userId: String(user._id),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId?.toString(),
    };

    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Calculate expiry
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + environment.sessionExpiryHours);

    // Create session
    await Session.create({
      userId: user._id as any,
      token,
      refreshToken,
      expiresAt,
      deviceInfo,
      ipAddress,
      isActive: true,
      lastActivity: new Date(),
    });

    // Update last login
    user.lastLogin = new Date();
    user.ssoToken = token;
    user.tokenExpiry = expiresAt;
    await user.save();

    return {
      user: {
        id: String(user._id),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        organizationId: user.organizationId?.toString(),
      },
      token,
      refreshToken,
      expiresIn: environment.jwtExpiresIn,
    };
  }

  async register(data: RegisterRequest): Promise<IUser> {
    // Check if user already exists
    const existingUser = await User.findOne({ email: data.email, isDeleted: false });

    if (existingUser) {
      throw new Error(ERROR_MESSAGES.ALREADY_EXISTS);
    }

    // Hash password
    const hashedPassword = await hashPassword(data.password);

    // Create user
    const user = await User.create({
      ...data,
      password: hashedPassword,
    });

    return user;
  }

  async verifySSO(token: string): Promise<TokenPayload> {
    // Verify token
    const decoded = verifyRefreshToken(token);

    // Check if session exists and is active
    const session = await Session.findOne({
      token,
      userId: decoded.userId,
      isActive: true,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      throw new Error(ERROR_MESSAGES.TOKEN_EXPIRED);
    }

    // Update last activity
    session.lastActivity = new Date();
    await session.save();

    return decoded;
  }

  async refreshToken(refreshTokenStr: string): Promise<{ token: string; refreshToken: string }> {
    // Verify refresh token
    const decoded = verifyRefreshToken(refreshTokenStr);

    // Find session
    const session = await Session.findOne({
      refreshToken: refreshTokenStr,
      userId: decoded.userId,
      isActive: true,
      expiresAt: { $gt: new Date() },
    });

    if (!session) {
      throw new Error(ERROR_MESSAGES.TOKEN_EXPIRED);
    }

    // Generate new tokens
    const payload: TokenPayload = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
      organizationId: decoded.organizationId,
    };

    const newToken = generateToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    // Update session
    session.token = newToken;
    session.refreshToken = newRefreshToken;
    session.lastActivity = new Date();
    
    // Extend expiry
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + environment.sessionExpiryHours);
    session.expiresAt = expiresAt;
    
    await session.save();

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  }

  async logout(token: string): Promise<void> {
    // Invalidate session
    await Session.updateMany(
      { token },
      { $set: { isActive: false } }
    );
  }

  async logoutAll(userId: string): Promise<void> {
    // Invalidate all sessions for user
    await Session.updateMany(
      { userId },
      { $set: { isActive: false } }
    );
  }
}

