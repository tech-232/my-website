import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import User from './User';
import { Service } from './Service';

export class Order extends Model {
  public id!: string;
  public userId!: string;
  public serviceId!: string;
  public deviceType?: string;
  public deviceModel?: string;
  public imei?: string;
  public status!: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  public amount!: number;
  public paymentMethod?: string;
  public paymentStatus!: 'pending' | 'completed' | 'failed';
  public notes?: string;
  public attachments?: string[];
  public trackingCode!: string;
  public completedAt?: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Order.init(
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
    serviceId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Service,
        key: 'id',
      },
    },
    deviceType: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    deviceModel: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    imei: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed', 'cancelled'),
      defaultValue: 'pending',
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    paymentStatus: {
      type: DataTypes.ENUM('pending', 'completed', 'failed'),
      defaultValue: 'pending',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    attachments: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    trackingCode: {
      type: DataTypes.STRING,
      unique: true,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'orders',
    timestamps: true,
  }
);

Order.belongsTo(User, { foreignKey: 'userId' });
Order.belongsTo(Service, { foreignKey: 'serviceId' });

export default Order;
