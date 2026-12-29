const express = require("express");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Application-level request logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Route-level API key middleware
const requireApiKey = (req, res, next) => {
  const apiKey = req.header("x-api-key");
  if (!apiKey || apiKey !== "abes-workshop-key") {
    return res.status(401).json({ error: "Unauthorized: valid x-api-key header required" });
  }
  next();
};

// Validation middleware for POST /notes
const validateNote = (req, res, next) => {
  const { title, content } = req.body;
  if (!title || typeof title !== "string" || !content || typeof content !== "string") {
    return res.status(400).json({ error: "Both title and content strings are required" });
  }
  next();
};

const notes = [
  { id: 1, title: "Middleware Order", content: "Executes top-to-bottom before route handlers." }
];

app.get("/", (req, res) => {
  res.json({
    experiment: "Experiment 07: Express Middleware",
    routes: ["GET /notes", "POST /notes (x-api-key required)", "GET /boom"]
  });
});

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/notes", requireApiKey, validateNote, (req, res) => {
  const note = {
    id: notes.length + 1,
    title: req.body.title.trim(),
    content: req.body.content.trim()
  };
  notes.push(note);
  res.status(201).json(note);
});

app.get("/boom", (req, res, next) => {
  const err = new Error("Simulated server failure");
  err.status = 500;
  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal Server Error",
    status
  });
});

app.listen(PORT, () => {
  console.log(`Express middleware server running at http://localhost:${PORT}`);
});