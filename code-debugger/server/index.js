import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import debugRouter from "./routes/debug.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/debug", debugRouter);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
