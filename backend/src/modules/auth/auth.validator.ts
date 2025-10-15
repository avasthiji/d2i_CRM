import Joi from 'joi';
import { emailValidator, passwordValidator, objectIdValidator } from '../../utils/validators.util';
import { ROLES } from '../../config/constants';

export const loginSchema = Joi.object({
  email: emailValidator.required(),
  password: Joi.string().required(),
});

export const registerSchema = Joi.object({
  email: emailValidator.required(),
  password: passwordValidator.required(),
  firstName: Joi.string().trim().min(2).max(50).required(),
  lastName: Joi.string().trim().min(2).max(50).required(),
  role: Joi.string().valid(...Object.values(ROLES)).optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  department: Joi.string().trim().max(100).optional(),
  organizationId: objectIdValidator.optional(),
});

export const ssoVerifySchema = Joi.object({
  token: Joi.string().required(),
});

export const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

