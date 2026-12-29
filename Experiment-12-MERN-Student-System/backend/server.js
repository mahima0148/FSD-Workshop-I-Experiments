require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const studentsRouter = require("./routes/students");

const app = express();
const PORT = Number(process.env.PORT) || 5004;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fsd_exp12_students";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));
app.use("/api/students", studentsRouter);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

let server;
async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB connected for MERN Student System");
    server = app.listen(PORT, () => console.log(`MERN Student System running at http://localhost:${PORT}`));
  } catch (err) {
    console.error("DB connection failed:", err.message);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`Received ${signal}, closing connections...`);
  if (server) await new Promise((resolve) => server.close(resolve));
  await mongoose.connection.close(false);
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
start();
