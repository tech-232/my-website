import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import User from './User';

export class Payment extends Model {
  public id!: string;
  public userId!: string;
  public orderId?: string;
  public amount!: number;
  public currency!: string;
  public method!: 'crypto' | 'bank_transfer' | 'mobile_money' | 'wallet';
  public status!: 'pending' | 'completed' | 'failed' | 'cancelled';
  public transactionId?: string;
  public description?: string;
  public metadata?: Record<string, any>;
  public verifiedAt?: Date;
  public verifiedBy?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Payment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: User,
        key: 'id',
      },
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: 'USD',
    },
    method: {
      type: DataTypes.ENUM('crypto', 'bank_transfer', 'mobile_money', 'wallet'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'completed', 'failed', 'cancelled'),
      defaultValue: 'pending',
    },
    transactionId: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    metadata: {
      type: DataTypes.JSON,
      defaultValue: {},
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    verifiedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'payments',
    timestamps: true,
  }
);

Payment.belongsTo(User, { foreignKey: 'userId' });

export default Payment;
