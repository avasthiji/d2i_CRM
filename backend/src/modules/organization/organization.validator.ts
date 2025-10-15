import Joi from 'joi';
import { objectIdValidator } from '../../utils/validators.util';
import { MODULES, SUBSCRIPTION_TYPES } from '../../config/constants';

export const createOrganizationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  code: Joi.string().trim().uppercase().min(2).max(20).required(),
  domain: Joi.string().trim().lowercase().optional(),
  settings: Joi.object().optional(),
  subscriptionType: Joi.string().valid(...Object.values(SUBSCRIPTION_TYPES)).default(SUBSCRIPTION_TYPES.FREE),
  modules: Joi.array().items(Joi.string().valid(...Object.values(MODULES))).default([]),
  isActive: Joi.boolean().default(true),
});

export const updateOrganizationSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).optional(),
  domain: Joi.string().trim().lowercase().optional(),
  settings: Joi.object().optional(),
  subscriptionType: Joi.string().valid(...Object.values(SUBSCRIPTION_TYPES)).optional(),
  modules: Joi.array().items(Joi.string().valid(...Object.values(MODULES))).optional(),
  isActive: Joi.boolean().optional(),
});

export const idParamSchema = Joi.object({
  id: objectIdValidator.required(),
});

