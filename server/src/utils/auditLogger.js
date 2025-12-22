import AuditLog from "../modules/audit/audit.model.js";

export const logAudit = async ({
  userId,
  action,
  req,
  metadata = {}
}) => {
  try {
    await AuditLog.create({
      userId,
      action,
      ip: req.ip,
      userAgent: req.headers["user-agent"],
      metadata
    });
  } catch (err) {
    console.error("Audit log failed:", err.message);
  }
};
