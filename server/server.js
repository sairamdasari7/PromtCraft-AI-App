import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import textRoutes from "./routes/textRoutes.js";
import imageRoutes from "./routes/imageRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/text", textRoutes);
app.use("/api/image", imageRoutes);

app.use(errorHandler);

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
