import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { admin, openAPI } from "better-auth/plugins";
import { connectDB } from "./connect-db";

const mongoose = await connectDB();
const db = mongoose.connection.db;

if (!db) {
  throw new Error("MongoDB connection is not initialized.");
}

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: "http://localhost:3000/",
  emailAndPassword: { enabled: true },
  plugins: [admin(), openAPI()],
});
