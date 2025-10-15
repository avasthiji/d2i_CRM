import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { AuthService } from './auth.service';
import { ResponseHandler } from '../../core/ResponseHandler';
import { SUCCESS_MESSAGES } from '../../config/constants';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const deviceInfo = req.headers['user-agent'];
    const ipAddress = req.ip;

    const result = await this.authService.login(req.body, deviceInfo, ipAddress);

    ResponseHandler.success(res, result, SUCCESS_MESSAGES.LOGIN_SUCCESS);
  });

  register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await this.authService.register(req.body);

    ResponseHandler.created(res, result, 'User registered successfully');
  });

  ssoVerify = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { token } = req.body;
    const result = await this.authService.verifySSO(token);

    ResponseHandler.success(res, result, 'Token verified successfully');
  });

  refreshToken = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { refreshToken } = req.body;
    const result = await this.authService.refreshToken(refreshToken);

    ResponseHandler.success(res, result, SUCCESS_MESSAGES.TOKEN_REFRESHED);
  });

  logout = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(' ')[1] || '';

    await this.authService.logout(token);

    ResponseHandler.success(res, null, SUCCESS_MESSAGES.LOGOUT_SUCCESS);
  });

  getProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    ResponseHandler.success(res, req.user, 'Profile retrieved successfully');
  });
}

