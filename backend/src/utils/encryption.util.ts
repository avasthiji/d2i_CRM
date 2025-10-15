import bcrypt from 'bcrypt';
import { environment } from '../config/environment';

export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, environment.bcryptRounds);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};

