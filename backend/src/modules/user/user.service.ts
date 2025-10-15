import { BaseService } from '../../core/BaseService';
import { User, IUser } from './user.model';
import { hashPassword } from '../../utils/encryption.util';

export class UserService extends BaseService<IUser> {
  constructor() {
    super(User);
  }

  async create(data: Partial<IUser>): Promise<IUser> {
    // Hash password if provided
    if (data.password) {
      data.password = await hashPassword(data.password);
    }

    return await super.create(data);
  }

  async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
    // Hash password if provided
    if (data.password) {
      data.password = await hashPassword(data.password);
    }

    return await super.update(id, data);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await this.findOne({ email });
  }

  async findByOrganization(organizationId: string): Promise<IUser[]> {
    return await User.find({
      organizationId,
      isDeleted: false,
    });
  }

  async updatePassword(userId: string, newPassword: string): Promise<boolean> {
    const hashedPassword = await hashPassword(newPassword);
    const result = await User.updateOne(
      { _id: userId },
      { $set: { password: hashedPassword } }
    );
    return result.modifiedCount > 0;
  }
}

