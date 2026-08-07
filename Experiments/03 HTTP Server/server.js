import http from "node:http";

const port = process.env.PORT || 3000;
const server = http.createServer((_request, response) => {
  response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Hello World");
});

server.listen(port, () => {
  console.log(`HTTP server running at http://localhost:${port}`);
})