import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";
import { Auth } from "./auth.model.ts";
import { Product } from "./product.model.ts";

export class Wishlist extends Model {}

Wishlist.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Auth,
        key: "id",
      },
    },

    productId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Product,
        key: "id",
      },
    },
  },
  {
    sequelize,
    tableName: "wishlist",
    timestamps: true,
  }
);

Auth.hasMany(Wishlist, {
  foreignKey: "userId",
});

Wishlist.belongsTo(Auth, {
  foreignKey: "userId",
});

Product.hasMany(Wishlist, {
  foreignKey: "productId",
});

Wishlist.belongsTo(Product, {
  foreignKey: "productId",
});