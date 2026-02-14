import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config()
export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/contacts-crud");
    console.log("✅ Database Connected");
  } catch (error) {
    console.error("❌ DB Error:", error.message);
    process.exit(1); // stop app if DB fails
  }
};
