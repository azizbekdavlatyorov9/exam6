import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";

export class Cart extends Model {
  declare id: number;
  declare userId: number;
  declare productId: number;
  declare quantity: number;
}

Cart.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    quantity: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  },
  {
    sequelize,
    tableName: "cart",
    timestamps: true,
  }
);

Cart.sync({ force: false });