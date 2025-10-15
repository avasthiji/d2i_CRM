import { Router } from 'express';
import { AuthController } from './auth.controller';
import { validate } from '../../middlewares/validation.middleware';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/role.middleware';
import { ROLES } from '../../config/constants';
import {
  loginSchema,
  registerSchema,
  ssoVerifySchema,
  refreshTokenSchema,
} from './auth.validator';

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/login', validate(loginSchema), authController.login);
router.post('/sso-verify', validate(ssoVerifySchema), authController.ssoVerify);
router.post('/refresh', validate(refreshTokenSchema), authController.refreshToken);

// Protected routes
router.post(
  '/register',
  authenticate,
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  validate(registerSchema),
  authController.register
);

router.post('/logout', authenticate, authController.logout);
router.get('/profile', authenticate, authController.getProfile);

export default router;

