import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import chatRouter from "./routes/chat.js";
import exerciseRouter from "./routes/exercise.js";
import stretchRouter from "./routes/stretch.js";
import musicRouter from "./routes/music.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FitMap Backend Running");
});

app.use("/api/chat", chatRouter);
app.use("/api/exercise", exerciseRouter);
app.use("/api/stretch", stretchRouter);
app.use("/api/music", musicRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
