const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Experiment 03: Node.js HTTP Server</h1><p>Server is running.</p>");
    return;
  }

  if (method === "GET" && url === "/about") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        course: "FSD Workshop-I (25VA351)",
        branch: "ECE",
        experiment: "03 - HTTP Server",
      })
    );
    return;
  }

  if (method === "GET" && url === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Route not found", path: url }));
});

server.listen(PORT, () => {
  console.log(`HTTP server running at http://localhost:${PORT}`);
});