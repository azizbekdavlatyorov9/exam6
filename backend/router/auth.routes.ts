import { Router } from "express"
import refreshToken from "../middlewares/refresh_token.ts";
import { authorization } from "../middlewares/authorization.ts";
import { changePassword, forgotPassword, getProfile, Login, Logout, Register, Verify } from "../controller/auth.controller.ts";


const authRouter = Router();
authRouter.post("/register",  Register);
authRouter.post("/verify", Verify);
authRouter.post("/login", Login);
authRouter.get("/refresh", refreshToken);
authRouter.get("/logout", Logout)
authRouter.post("/forgot-password", forgotPassword);
authRouter.post("/change-password", authorization, changePassword);
authRouter.get("/profile", authorization, getProfile )


export default  authRouter;
