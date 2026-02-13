import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/userRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

app.listen(5000, () => console.log(`Server running on port 5000`));

app.use(cors({
  origin: "https://your-frontend-name.vercel.app" // Unga Vercel link inga varanum
}));