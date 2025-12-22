import bcrypt from "bcryptjs";
import User from "./user.model.js";
import { signToken } from "../../utils/jwt.js";
import { ROLE_PERMISSIONS } from "../../config/roles.js";
import { logAudit } from "../../utils/auditLogger.js";
import BlacklistedToken from "./tokenBlacklist.model.js";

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

  const token = signToken(user);

  await logAudit({
    userId: user._id,
    action: "USER_REGISTER",
    req,
  });

  res.status(201).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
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

  const token = signToken({ user });
  await logAudit({
    userId: user._id,
    action: "USER_LOGIN",
    req,
  });

  res.status(200).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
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
    expiresAt: new Date(decoded.exp * 1000)
  });

  await logAudit({
    userId: req.user.id,
    action: "USER_LOGOUT",
    req
  });

  res.json({ message: "Logged out" });
};