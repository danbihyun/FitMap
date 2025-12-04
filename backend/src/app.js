import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import weatherRouter from "./routes/weather.js";
import facilitiesRouter from "./routes/facilities.js";
import chatRouter from "./routes/chat.js";
import exerciseRouter from "./routes/exercise.js";
import stretchRouter from "./routes/stretch.js";
import musicRouter from "./routes/music.js";
import goalRouter from "./routes/goal.js";
import workoutRouter from "./routes/workout.js";
import preferenceRouter from "./routes/preference.js";
import userRouter from "./routes/user.js";
import errorHandler from "./middleware/errorHandler.js";


const app = express();

app.use('/api/facilities', facilitiesRouter)
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, "../public");

app.use(express.static(publicDir));

app.use("/auth", authRoutes);
app.use("/weather", weatherRouter);
app.use("/api/facilities", facilitiesRouter);
app.use("/api/chat", chatRouter);
app.use("/api/exercise", exerciseRouter);
app.use("/api/stretch", stretchRouter);
app.use("/api/music", musicRouter);
app.use("/api/goal", goalRouter);
app.use("/api/workout", workoutRouter);
app.use("/api/preference", preferenceRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.use(errorHandler);

export default app;

