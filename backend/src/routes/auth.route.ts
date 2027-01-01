import express from "express";
import { getCurrentUser, googleAuth} from "../controllers/auth.controller.js";
import { isAuth } from "../middlewares/isAuth.middleware.js";

const authRouter = express.Router();

authRouter.post("/google", googleAuth);
authRouter.get("/me", isAuth, getCurrentUser);

export default authRouter;
