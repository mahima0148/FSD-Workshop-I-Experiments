const http = require("http");
const { buildSchema, graphql } = require("graphql");

const PORT = process.env.PORT || 4000;

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    branch: String!
    semester: Int!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, branch: String!, semester: Int!): Student!
  }
`);

let students = [
  { id: "1", name: "Mahima", branch: "ECE", semester: 3 },
  { id: "2", name: "Aarav", branch: "ECE", semester: 3 },
];

const root = {
  hello: () => "Hello from Experiment 04 GraphQL API!",
  students: () => students,
  student: ({ id }) => students.find((item) => item.id === id) || null,
  addStudent: ({ name, branch, semester }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      branch,
      semester,
    };
    students.push(newStudent);
    return newStudent;
  },
};

const graphiqlHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>GraphQL API Playground</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; background: #111827; color: #f9fafb; }
    textarea { width: 100%; height: 180px; background: #1f2937; color: #e5e7eb; border: 1px solid #374151; padding: 12px; font-family: monospace; }
    button { margin-top: 12px; padding: 10px 18px; cursor: pointer; background: #2563eb; color: #fff; border: none; border-radius: 6px; }
    pre { margin-top: 16px; padding: 14px; background: #030712; border: 1px solid #374151; overflow-x: auto; }
  </style>
</head>
<body>
  <h2>Experiment 04: GraphQL Playground</h2>
  <textarea id="query">{ hello students { id name branch semester } }</textarea>
  <br />
  <button onclick="runQuery()">Run Query</button>
  <pre id="result">Output will appear here...</pre>
  <script>
    async function runQuery() {
      const query = document.getElementById("query").value;
      const res = await fetch("/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      document.getElementById("result").textContent = JSON.stringify(data, null, 2);
    }
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/graphql") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(graphiqlHtml);
    return;
  }

  if (req.method === "POST" && req.url === "/graphql") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", async () => {
      try {
        const { query, variables } = JSON.parse(body || "{}");
        const result = await graphql({
          schema,
          source: query,
          rootValue: root,
          variableValues: variables,
        });
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ message: "Use /graphql endpoint" }));
});

server.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});