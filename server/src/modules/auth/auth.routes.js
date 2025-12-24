import express from "express";
import { login, register, logout, getMe } from "./auth.controller.js";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";


const router = express.Router();

router.post("/login", login);
router.post("/register", register);

router.get("/me", authorize, getMe);

router.post("/logout", authenticate, logout);


export default router;
