const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const publicDir = path.join(__dirname, "public");

const server = http.createServer((req, res) => {
  console.log(`Request: ${req.url}`);

  // Default to index.html
  let filePath = path.join(publicDir, req.url === "/" ? "index.html" : req.url);

// If the requested URL has no extension, assume .html
if (!path.extname(filePath)) {
  filePath += ".html";
}

const ext = path.extname(filePath);
let contentType = "text/html";

  // Set correct content type
  switch (ext) {
    case ".css":
      contentType = "text/css";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".txt":
      contentType = "text/plain";
      break;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 - File Not Found</h1>");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(data);
    }
  });
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
