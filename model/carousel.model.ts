import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";

export class Carousel extends Model {
  title!: string;
  description!: string;
  image!: string;
}

Carousel.init(
  {
    title:{
      type:DataTypes.STRING,
      allowNull:false
    },
    description:{
      type:DataTypes.STRING,
      allowNull:false
    },
    image:{
      type:DataTypes.STRING,
      allowNull:false
    },
  },
  {
    tableName:"carousels",
    timestamps:true,
    sequelize,
  }
);
