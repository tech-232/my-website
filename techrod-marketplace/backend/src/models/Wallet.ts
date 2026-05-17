import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import User from './User';

export class Wallet extends Model {
  public id!: string;
  public userId!: string;
  public balance!: number;
  public totalDeposited!: number;
  public totalSpent!: number;
  public lastUpdate?: Date;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Wallet.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: User,
        key: 'id',
      },
    },
    balance: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    totalDeposited: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    totalSpent: {
      type: DataTypes.DECIMAL(15, 2),
      defaultValue: 0,
    },
    lastUpdate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'wallets',
    timestamps: true,
  }
);

export class WalletTransaction extends Model {
  public id!: string;
  public walletId!: string;
  public type!: 'deposit' | 'withdrawal' | 'purchase' | 'refund';
  public amount!: number;
  public description?: string;
  public status!: 'pending' | 'completed' | 'failed';
  public referenceId?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

WalletTransaction.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    walletId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Wallet,
        key: 'id',
      },
    },
    type: {
      type: DataTypes.ENUM('deposit', 'withdrawal', 'purchase', 'refund'),
      allowNull: false,
    },
    amount: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'completed', 'failed'),
      defaultValue: 'pending',
    },
    referenceId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'wallet_transactions',
    timestamps: true,
  }
);

Wallet.hasMany(WalletTransaction, { foreignKey: 'walletId' });
WalletTransaction.belongsTo(Wallet, { foreignKey: 'walletId' });

export default { Wallet, WalletTransaction };
