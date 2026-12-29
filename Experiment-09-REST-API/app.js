require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const itemsRoutes = require("./routes/itemsRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5002;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fsd_exp09_db";

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ experiment: "Experiment 09: REST API", status: "ok" });
});

app.use("/api/items", itemsRoutes);
app.use(notFound);
app.use(errorHandler);

connectDB(MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`REST API running at http://localhost:${PORT}`)))
  .catch((err) => {
    console.error("Startup failed:", err.message);
    process.exit(1);
  });
