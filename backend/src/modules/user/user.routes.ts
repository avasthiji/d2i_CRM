import { Router } from 'express';
import { UserController } from './user.controller';
import { validate, validateParams } from '../../middlewares/validation.middleware';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/role.middleware';
import { ROLES } from '../../config/constants';
import {
  createUserSchema,
  updateUserSchema,
  updatePasswordSchema,
  idParamSchema,
} from './user.validator';

const router = Router();
const userController = new UserController();

// All routes require authentication
router.use(authenticate);

// Profile routes (any authenticated user)
router.get('/profile', userController.getProfile);
router.put('/profile', validate(updateUserSchema), userController.updateProfile);
router.post('/change-password', validate(updatePasswordSchema), userController.changePassword);

// User management routes (admin and superadmin)
router.get(
  '/',
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  userController.getAll
);

router.get(
  '/:id',
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  validateParams(idParamSchema),
  userController.getById
);

router.post(
  '/',
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  validate(createUserSchema),
  userController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  validateParams(idParamSchema),
  validate(updateUserSchema),
  userController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPERADMIN, ROLES.ADMIN),
  validateParams(idParamSchema),
  userController.delete
);

export default router;

