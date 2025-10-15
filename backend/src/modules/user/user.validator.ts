import Joi from 'joi';
import { emailValidator, passwordValidator, objectIdValidator, phoneValidator } from '../../utils/validators.util';
import { ROLES } from '../../config/constants';

export const createUserSchema = Joi.object({
  email: emailValidator.required(),
  password: passwordValidator.required(),
  firstName: Joi.string().trim().min(2).max(50).required(),
  lastName: Joi.string().trim().min(2).max(50).required(),
  role: Joi.string().valid(...Object.values(ROLES)).default(ROLES.USER),
  phone: phoneValidator.optional(),
  department: Joi.string().trim().max(100).optional(),
  organizationId: objectIdValidator.optional(),
  profileImage: Joi.string().uri().optional(),
});

export const updateUserSchema = Joi.object({
  email: emailValidator.optional(),
  firstName: Joi.string().trim().min(2).max(50).optional(),
  lastName: Joi.string().trim().min(2).max(50).optional(),
  role: Joi.string().valid(...Object.values(ROLES)).optional(),
  phone: phoneValidator.optional(),
  department: Joi.string().trim().max(100).optional(),
  organizationId: objectIdValidator.optional(),
  profileImage: Joi.string().uri().optional(),
  isActive: Joi.boolean().optional(),
});

export const updatePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: passwordValidator.required(),
  confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required()
    .messages({ 'any.only': 'Passwords must match' }),
});

export const idParamSchema = Joi.object({
  id: objectIdValidator.required(),
});

