import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import type { TokenPayload } from "../utils/token.generator.ts";

const adminChecker = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      res.status(401).json({
        message: "No token provided",
      });
      return;
    }

    const decode = jwt.verify(
      token,
      process.env.SECRET_KEY as string,
    ) as TokenPayload;

    req.user = decode;

    if (decode.role !== "admin") {
      res.status(403).json({
        message: "You are not admin",
      });
      return;
    }

    next();
  } catch (error: any) {
    res.status(401).json({
      message: error.message || "Invalid token",
    });
  }
};

export default adminChecker;
