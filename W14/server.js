const http = require("http"); // HTTP module to create server
const fs = require("fs"); // File system module to read files
const path = require("path"); // Path module to handle file paths

const PORT = 3000;

// Create server
const server = http.createServer((req, res) => {

  // API route
  if (req.url === "/api/users" && req.method === "GET") {
    fs.readFile("users.json", "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error reading file");
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    });
  }

  // Serve HTML page
  else if (req.url === "/" || req.url === "/index.html") {
    fs.readFile("index.html", (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }

  else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});