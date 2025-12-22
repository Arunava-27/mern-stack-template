import { ROLE_PERMISSIONS } from "../config/roles.js";

export const authorize = (permission) => {
  return (req, res, next) => {
    const role = req.user.role;
    const permissions = ROLE_PERMISSIONS[role] || [];

    if (!permissions.includes(permission)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
};
