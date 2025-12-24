import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  let connected = false;
  let retries = 0;
  const maxRetries = 50; // ~100 seconds max

  while (!connected && retries < maxRetries) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("MongoDB connected");
      connected = true;
    } catch (error) {
      retries++;
      console.log(`Connection attempt ${retries} failed. Retrying in 2 seconds...`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  if (!connected) {
    throw new Error("Failed to connect to MongoDB after multiple attempts");
  }
};
