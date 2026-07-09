import express from "express";
import { signUp,home,login,logout } from "../controllers/auth.controller.js";

const authRouter = express.Router();
authRouter.get("/",home);
authRouter.post("/signup",signUp);
authRouter.post("/login",login);
authRouter.post("/logout",logout);
export default authRouter;