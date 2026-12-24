/* ============================================================
 * AnatomAR — server tĩnh tối giản, không cần cài thư viện.
 * Chạy:  node server.js   rồi mở  http://localhost:8080
 * (Chỉ phục vụ tệp tĩnh; không phải backend thật của ứng dụng.)
 * ============================================================ */
const http = require("http");
const fs = require("fs");
const path = require("path");
const suggestions = require("./js/data/suggestion-data");
const catalog = require("./js/data/catalog-data");

const ROOT = __dirname;
const PORT = process.env.PORT || 8080;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".glb": "model/gltf-binary",
  ".md": "text/plain; charset=utf-8",
};

http
  .createServer((req, res) => {
    if (suggestions.handle(req, res)) return;
    if (catalog.handle(req, res)) return;
    let urlPath = decodeURIComponent(req.url.split("?")[0]);
    if (urlPath === "/") urlPath = "/index.html";
    const filePath = path.join(ROOT, urlPath);
    /* Chặn truy cập ra ngoài thư mục dự án */
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("404 — Không tìm thấy tệp");
      }
      res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
      res.end(data);
    });
  })
  .listen(PORT, () => console.log(`AnatomAR đang chạy tại http://localhost:${PORT}`));
