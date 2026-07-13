import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.ts";

export class Auth extends Model {
  declare username: string;
  declare email: string;
  declare password: string;
  declare otp: string | null;
  declare otpTime: bigint | null;
  declare role: "admin" | "user" | "superadmin";
}

Auth.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        len: {
          args: [3, 50],
          msg: "Ism kamida 3 ta belgidan iborat bo'lishi kerak",
        },
        is: {
          args: /^[a-zA-Z\s]+$/,
          msg: "Username faqat harflardan iborat bo'lishi kerak",
        },
        notEmpty: {
          msg: "Username bo'sh bo'lishi mumkin emas",
        },
      },
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: {
          msg: "Email noto'g'ri formatda",
        },
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    otp: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },

    otpTime: {
      type: DataTypes.BIGINT,
      allowNull: true,
      defaultValue: null,
    },

    role: {
      type: DataTypes.ENUM("admin", "user", "superadmin"),
      allowNull: false,
      defaultValue: "user",
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: true,
  }
);