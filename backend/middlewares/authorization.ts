import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import type { TokenPayload } from "../utils/token.generator.ts";

export const authorization = (req:Request, res:Response, next:NextFunction):void => {
  try{
    const token = req.cookies?.access_token;

     if (!token) {
      res.status(401).json({
        message: "No token provided",
      });
      return;
    }

    const decode = jwt.verify(
      token,
      process.env.SECRET_KEY as string
    ) as TokenPayload;

    req.user = decode;

    next();
  }catch(error:any){
    next(error);
  }
}