import express from "express";
import { authenticate } from "../../middlewares/auth.middleware.js";
import { authorize } from "../../middlewares/authorize.middleware.js";

const router = express.Router();

router.get(
  "/",
  authenticate,
  authorize("dashboard:view"),
  (req, res) => {
    res.json({ message: "Dashboard data" });
  }
);

export default router;
