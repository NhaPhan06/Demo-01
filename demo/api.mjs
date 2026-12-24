// DEMO ONLY: serves the sample data over HTTP for the Docker demo.
import { createServer } from "node:http";
import { sample } from "./data.mjs";

createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  const data = sample(u.pathname.replace("/api", ""), u.searchParams);
  res.writeHead(data ? 200 : 404, { "content-type": "application/json" });
  res.end(JSON.stringify({ data, resultStatus: data ? "Success" : "NotFound", messages: [] }));
}).listen(5098, "127.0.0.1");
