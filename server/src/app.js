import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import { connectDB } from "./config/db.js";

const app = express();
app.use(express.json());
connectDB();

app.use(
  cors({
    origin: "http://localhost:5173", // EXACT frontend origin
    credentials: true               // ALLOW cookies
  })
);
app.use(express.json());

app.get("/api/health", (_, res) => {
  console.log("Health API Called");
  res.json({ status: "OK" });
});

app.use("/api/auth", authRoutes);

export default app;
