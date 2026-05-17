import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import User from './User';

export class AdminUser extends Model {
  public id!: string;
  public userId!: string;
  public role!: 'superadmin' | 'admin' | 'moderator';
  public permissions!: string[];
  public lastLogin?: Date;
  public ipAddress?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

AdminUser.init(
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
    role: {
      type: DataTypes.ENUM('superadmin', 'admin', 'moderator'),
      defaultValue: 'admin',
    },
    permissions: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'admin_users',
    timestamps: true,
  }
);

AdminUser.belongsTo(User, { foreignKey: 'userId' });

export default AdminUser;
