import bcrypt from "bcryptjs";
import User from "./user.model.js";
import { signAccessToken,signRefreshToken } from "../../utils/jwt.js";
import { ROLE_PERMISSIONS } from "../../config/roles.js";
import { logAudit } from "../../utils/auditLogger.js";
import BlacklistedToken from "./tokenBlacklist.model.js";
import RefreshToken from "./refreshToken.model.js";
import dotenv from "dotenv";

dotenv.config();

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields required" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed,
    role: "user", // default role
  });

  // const token = signToken(user);

  await logAudit({
    userId: user._id,
    action: "USER_REGISTER",
    req,
  });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  await RefreshToken.create({
    userId: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7 * 86400000),
  });

  res.status(201)
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      // for production, uncomment the following lines
      // secure: true,
      // sameSite: "strict",
      // for development, use the following line
      secure: false,
      sameSite: "lax",
    })
    .json({
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        permissions: ROLE_PERMISSIONS[user.role],
      },
    });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Invalid credentials" });

  // const token = signToken({ user });
  await logAudit({
    userId: user._id,
    action: "USER_LOGIN",
    req,
  });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  await RefreshToken.create({
    userId: user._id,
    token: refreshToken,
    expiresAt: new Date(Date.now() + 7 * 86400000),
  });

  res.status(200)
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    })
    .json({
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        permissions: ROLE_PERMISSIONS[user.role],
      },
    });
};

export const logout = async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];

  const decoded = jwt.decode(token);

  await BlacklistedToken.create({
    token,
    expiresAt: new Date(decoded.exp * 1000),
  });

  await RefreshToken.deleteMany({ userId: req.user.id });

  await logAudit({
    userId: req.user.id,
    action: "USER_LOGOUT",
    req,
  });

  res.status(200).json({ message: "Logged out" });
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  res.json({
    id: user._id,
    name: user.name,
    role: user.role,
    permissions: ROLE_PERMISSIONS[user.role],
  });
};


export const refresh = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "No refresh token" });

  const stored = await RefreshToken.findOne({ token });
  if (!stored) return res.status(403).json({ message: "Invalid refresh token" });

  const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(payload.id);

  const newAccessToken = signAccessToken(user);
  res.json({ accessToken: newAccessToken });
};
