// Servidor estático mínimo para ver o mock. Uso: node design/redesign/serve.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = normalize(join(fileURLToPath(import.meta.url), "..", "..", ".."));
const types = { ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".css": "text/css", ".js": "text/javascript" };

createServer(async (req, res) => {
  const path = normalize(join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)));
  if (!path.startsWith(root)) return res.writeHead(403).end();
  try {
    const body = await readFile(path);
    res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end("404");
  }
}).listen(4174, () => console.log("Mock em http://localhost:4174/design/redesign/mock.html"));
