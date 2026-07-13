import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";
import { Product } from "./product.model.ts";

export class Category extends Model {
  name!: string;
  image!: string;
  leftAt!: Date | null;
}

Category.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    leftAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: true,
  }
);

// Association
Category.hasMany(Product, {
  foreignKey: "categoryId",
  as: "products",
});