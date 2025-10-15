import { Router } from 'express';
import { OrganizationController } from './organization.controller';
import { validate, validateParams } from '../../middlewares/validation.middleware';
import { authenticate } from '../../middlewares/auth.middleware';
import { authorize } from '../../middlewares/role.middleware';
import { ROLES } from '../../config/constants';
import {
  createOrganizationSchema,
  updateOrganizationSchema,
  idParamSchema,
} from './organization.validator';

const router = Router();
const organizationController = new OrganizationController();

// All routes require authentication and superadmin role
router.use(authenticate);
router.use(authorize(ROLES.SUPERADMIN));

router.get('/', organizationController.getAll);
router.get('/:id', validateParams(idParamSchema), organizationController.getById);
router.post('/', validate(createOrganizationSchema), organizationController.create);
router.put('/:id', validateParams(idParamSchema), validate(updateOrganizationSchema), organizationController.update);
router.delete('/:id', validateParams(idParamSchema), organizationController.delete);

export default router;

