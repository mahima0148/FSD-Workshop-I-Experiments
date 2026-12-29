const express = require("express");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

let items = [
  { id: 1, name: "Node.js Notes", topic: "Event Loop" },
  { id: 2, name: "GraphQL Guide", topic: "Schema & Queries" },
];

app.get("/", (req, res) => {
  res.json({ message: "Experiment 05: Express CRUD API running", endpoints: ["/items"] });
});

// READ all
app.get("/items", (req, res) => {
  res.json(items);
});

// READ single
app.get("/items/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

// CREATE
app.post("/items", (req, res) => {
  const { name, topic } = req.body;
  if (!name) return res.status(400).json({ error: "name is required" });
  const newItem = {
    id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1,
    name,
    topic: topic || "General",
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// UPDATE
app.put("/items/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Item not found" });
  if (req.body.name !== undefined) item.name = req.body.name;
  if (req.body.topic !== undefined) item.topic = req.body.topic;
  res.json(item);
});

// DELETE
app.delete("/items/:id", (req, res) => {
  const index = items.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Item not found" });
  const [deleted] = items.splice(index, 1);
  res.json({ deleted });
});

app.listen(PORT, () => {
  console.log(`Express CRUD server running at http://localhost:${PORT}`);
});