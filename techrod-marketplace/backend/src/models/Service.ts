import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class ServiceCategory extends Model {
  public id!: string;
  public name!: string;
  public description?: string;
  public icon?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

ServiceCategory.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    icon: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'service_categories',
    timestamps: true,
  }
);

export class Service extends Model {
  public id!: string;
  public categoryId!: string;
  public name!: string;
  public description?: string;
  public price!: number;
  public basePrice!: number;
  public serviceType!: 'unlock' | 'repair' | 'credit' | 'tool' | 'support';
  public deliveryTime?: string;
  public isActive!: boolean;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Service.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: ServiceCategory,
        key: 'id',
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    basePrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    serviceType: {
      type: DataTypes.ENUM('unlock', 'repair', 'credit', 'tool', 'support'),
      defaultValue: 'unlock',
    },
    deliveryTime: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    tableName: 'services',
    timestamps: true,
  }
);

Service.belongsTo(ServiceCategory, { foreignKey: 'categoryId' });

export default { ServiceCategory, Service };
