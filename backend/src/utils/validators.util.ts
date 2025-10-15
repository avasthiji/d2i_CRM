import Joi from 'joi';

export const objectIdValidator = Joi.string().pattern(/^[0-9a-fA-F]{24}$/);

export const emailValidator = Joi.string().email().lowercase().trim();

export const passwordValidator = Joi.string()
  .min(8)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
  .message('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character');

export const phoneValidator = Joi.string().pattern(/^[0-9]{10}$/);

export const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sortBy: Joi.string().default('createdAt'),
  order: Joi.string().valid('asc', 'desc').default('desc'),
  search: Joi.string().allow('').optional(),
});

