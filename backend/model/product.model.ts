import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";
import { Category } from "./category.model.ts";

export class Product extends Model {
  title!: string;
  description!: string;
  price!: number;
  discount!: number;
  stock!: number;
  rating!: number;
  brand!: string;
  images!: string;
  categoryId!: number;
  leftAt!: Date | null;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    price: {
      type: DataTypes.DOUBLE,
      allowNull: false,
    },

    discount: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    rating: {
      type: DataTypes.DOUBLE,
      defaultValue: 0,
    },

    brand: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    images: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categories",
        key: "id",
      },
    },

    leftAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    sequelize,
    tableName: "products",
    timestamps: true,
  }
);


export default Product;