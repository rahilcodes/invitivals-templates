import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4173);
const TEMPLATES_ROOT = path.resolve(path.join(__dirname, "templates"));
const DEFAULT_TEMPLATE = process.env.DEFAULT_TEMPLATE || "50th-anniversary-01";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".mp4": "video/mp4",
  ".ics": "text/calendar; charset=utf-8",
};

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const clean = path.normalize(reqPath).replace(/^(\.\.[/\\])+/, "").replace(/^[/\\]+/, "");

  // Support /_core/* globally AND map root URLs directly to the default demo template
  let filePath;
  if (clean.startsWith("_core" + path.sep) || clean.startsWith("_core/") || clean === "_core") {
    filePath = path.join(TEMPLATES_ROOT, clean);
  } else {
    const candidate = path.join(TEMPLATES_ROOT, clean);
    if (clean && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      filePath = candidate;
    } else if (clean && fs.existsSync(path.join(candidate, "index.html"))) {
      filePath = path.join(candidate, "index.html");
    } else {
      filePath = path.join(TEMPLATES_ROOT, DEFAULT_TEMPLATE, clean === "" ? "index.html" : clean);
    }
  }

  if (!filePath.startsWith(TEMPLATES_ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Not Found: ${reqPath}`);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": "no-cache",
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Invitivals preview server running at http://127.0.0.1:${PORT}/`);
  console.log(`Default template: ${DEFAULT_TEMPLATE} (also serves /_core/* & sibling templates)`);
});
