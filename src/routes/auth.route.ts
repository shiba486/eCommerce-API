import { login } from "@/controllers/auth/login";
import { logout } from "@/controllers/auth/logout";
import { Profile } from "@/controllers/auth/profile";
import { register } from "@/controllers/auth/register";
import { errorHandler } from "@/helpers/errorHandler";
import { authMiddleware } from "@/middlewares/auth.middleware";
import { upload } from "@/middlewares/multer.middleware";
import {Router} from "express";


const authRouter:Router = Router();

authRouter.post("/register",[upload.single("avatar")],errorHandler(register));
authRouter.post("/login",errorHandler(login));
authRouter.get("/profile",[authMiddleware],errorHandler(Profile));
authRouter.get("/logout",[authMiddleware],errorHandler(logout));

export {authRouter};