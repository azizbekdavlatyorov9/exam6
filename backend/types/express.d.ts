import { TokenPayload } from "../utils/token.generator";

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export {};