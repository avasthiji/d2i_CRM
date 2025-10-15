import mongoose, { Schema, Document } from 'mongoose';
import { MODULES, SUBSCRIPTION_TYPES } from '../../config/constants';

export interface IOrganization extends Document {
  name: string;
  code: string;
  domain?: string;
  settings: Record<string, any>;
  isActive: boolean;
  subscriptionType: string;
  modules: string[];
  isDeleted: boolean;
  createdBy?: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrganizationSchema = new Schema<IOrganization>(
  {
    name: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    code: {
      type: String,
      required: [true, 'Organization code is required'],
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: [20, 'Code cannot exceed 20 characters'],
    },
    domain: {
      type: String,
      trim: true,
      lowercase: true,
    },
    settings: {
      type: Schema.Types.Mixed,
      default: {},
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    subscriptionType: {
      type: String,
      enum: Object.values(SUBSCRIPTION_TYPES),
      default: SUBSCRIPTION_TYPES.FREE,
    },
    modules: {
      type: [String],
      enum: Object.values(MODULES),
      default: [],
    },
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: function (doc, ret: any) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Indexes
OrganizationSchema.index({ code: 1 });
OrganizationSchema.index({ isDeleted: 1 });

export const Organization = mongoose.model<IOrganization>('Organization', OrganizationSchema);

