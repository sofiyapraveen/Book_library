import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const mongoDBURL = process.env.MONGO_CONN;
export const JWT_SECRET = process.env.JWT_SECRET;
