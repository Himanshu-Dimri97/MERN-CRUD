import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

dotenv.config()
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", userRoutes);

app.listen("3002", () => {
    console.log("Server started")
})