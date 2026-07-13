import bcrypt from "bcryptjs";
import type { NextFunction, Request, Response } from "express";
import sendEmail from "../utils/email.sender.ts";
import { Auth } from "../model/auth.model.ts";
import { access_token, refresh_token } from "../utils/token.generator.ts";

Auth.sync({ force: false });

export const Register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { username, email, password } = req.body;

    const foundedUser = await Auth.findOne({
      where: { email },
    });

    if (foundedUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const randomCode = Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 10),
    ).join("");

    const otpTime = Date.now() + 120000;

    const hashPassword = await bcrypt.hash(password, 12);

    await sendEmail(email, randomCode);

    await Auth.create({
      username,
      email,
      password: hashPassword,
      otp: randomCode,
      otpTime,
    });

    res.status(201).json({
      message: "Registered",
    });
  } catch (error: any) {
    next(error);
  }
};

export const Login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const foundedUser = await Auth.findOne({
      where: { email },
    });

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const decode = await bcrypt.compare(
      password,
      foundedUser.getDataValue("password"),
    );

    if (!decode) {
      return res.status(400).json({
        message: "Wrong password",
      });
    }

    const randomCode = Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 10),
    ).join("");

    const otpTime = Date.now() + 120000;

    await sendEmail(email, randomCode);

    await Auth.update(
      {
        otp: randomCode,
        otpTime,
      },
      {
        where: {
          id: foundedUser.getDataValue("id"),
        },
      },
    );

    res.status(200).json({
      message: "Please check your email",
    });
  } catch (error: any) {
    next(error);
  }
};


export const Verify = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, code } = req.body;

    const foundedUser = await Auth.findOne({
      where: { email },
    });

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (Number(foundedUser.getDataValue("otpTime")) < Date.now()) {
      return res.status(400).json({
        message: "Code expired",
      });
    }

    if (foundedUser.getDataValue("otp") !== code) {
      return res.status(400).json({
        message: "Wrong code",
      });
    }

    const payload = {
      id: foundedUser.getDataValue("id"),
      email: foundedUser.getDataValue("email"),
      role: foundedUser.getDataValue("role"),
    };

    const access = access_token(payload);
    const refresh = refresh_token(payload);

    res.cookie("accessToken", access, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refresh, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    await Auth.update(
      {
        otp: null,
        otpTime: null,
      },
      {
        where: {
          id: foundedUser.getDataValue("id"),
        },
      },
    );

    res.status(200).json({
      message: "Success",
      token: access,
    });
  } catch (error: any) {
    next(error);
  }
};

export const Logout = async (
  req: Request,
  res: Response,
) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  res.status(200).json({
    message: "Logout success",
  });
};

export const getProfile = async (
  req: Request,
  res: Response,
) => {
  try {
    const foundedUser = await Auth.findByPk(req.user.id, {
      attributes: {
        exclude: ["password"],
      },
    });

    res.status(200).json(foundedUser);
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response,
) => {
  try {
    const { email } = req.body;

    const foundedUser = await Auth.findOne({
      where: { email },
    });

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const randomCode = Array.from(
      { length: 6 },
      () => Math.floor(Math.random() * 10),
    ).join("");

    const otpTime = Date.now() + 120000;

    await sendEmail(email, randomCode);

    await Auth.update(
      {
        otp: randomCode,
        otpTime,
      },
      {
        where: {
          id: foundedUser.getDataValue("id"),
        },
      },
    );

    res.status(200).json({
      message: "Please check your email",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const changePassword = async (
  req: Request,
  res: Response,
) => {
  try {
    const { new_password } = req.body;

    const foundedUser = await Auth.findOne({
      where: {
        email: req.user.email,
      },
    });

    if (!foundedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const hashPassword = await bcrypt.hash(new_password, 12);

    await Auth.update(
      {
        password: hashPassword,
      },
      {
        where: {
          id: foundedUser.getDataValue("id"),
        },
      },
    );

    res.status(200).json({
      message: "Password updated",
    });
  } catch (error: any) {
    res.status(500).json({
      message: error.message,
    });
  }
};