import mongoose from "mongoose";

const auditSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId },
  action: { type: String, required: true },
  ip: String,
  userAgent: String,
  metadata: Object,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("AuditLog", auditSchema);
