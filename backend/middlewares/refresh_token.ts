import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { access_token, refresh_token} from "../utils/token.generator.ts";
import type { TokenPayload } from "../utils/token.generator.ts";




const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = req.cookies?.refreshToken;

    if (!token) {
      throw new Error("No token provided");
    }

    // Tokenni dekod qilish
    const decode = jwt.verify(
      token,
      process.env.REFRESH_SECRET_KEY as string
    ) as TokenPayload;

    req.user = decode;

  
   const payload: TokenPayload = {
  id: decode.id,
  email: decode.email,
  role: decode.role,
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

    res.status(200).json({
      message: "Success",
    });
  } catch (error: any) {
    next(error);
  }
};

export default refreshToken;