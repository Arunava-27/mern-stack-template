import jwt from "jsonwebtoken";
import BlacklistedToken from "../modules/auth/tokenBlacklist.model.js";

export const authenticate = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "No token" });

  const token = auth.split(" ")[1];

  const blacklisted = await BlacklistedToken.findOne({ token });
  if (blacklisted)
    return res.status(401).json({ message: "Token revoked" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};
