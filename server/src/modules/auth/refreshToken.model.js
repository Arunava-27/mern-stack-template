import mongoose from "mongoose";

const refreshSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  token: String,
  expiresAt: Date
});

export default mongoose.model("RefreshToken", refreshSchema);
