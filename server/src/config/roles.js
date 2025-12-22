export const ROLES = {
  ADMIN: "admin",
  USER: "user"
};

export const ROLE_PERMISSIONS = {
  admin: [
    "dashboard:view",
    "users:view",
    "users:manage",
    "settings:manage"
  ],
  user: [
    "dashboard:view"
  ]
};
