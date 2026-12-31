/* Lưu danh mục học liệu dùng chung trong db.json. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const file = path.join(__dirname, "..", "..", "db.json");
const collections = ["bodySystems", "organs", "organModels", "quizQuestions", "flashcards"];
function read() { return JSON.parse(fs.readFileSync(file, "utf8")); }
function save(db) {
  fs.writeFileSync(file + ".tmp", JSON.stringify(db, null, 2) + "\n", "utf8");
  fs.renameSync(file + ".tmp", file);
}
function handle(req, res) {
  const match = /^\/api\/catalog(?:\/([a-zA-Z]+)(?:\/([a-zA-Z0-9_-]+))?)?$/.exec(req.url.split("?")[0]);
  if (!match) return false;
  const reply = (code, value) => {
    res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(value));
  };
  const [, collection, id] = match;
  if (req.method === "GET" && !collection) {
    try { const db = read(); reply(200, Object.fromEntries(collections.map(k => [k, db[k] || []]))); }
    catch (_) { reply(500, { error: "Không đọc được học liệu." }); }
    return true;
  }
  if (!collections.includes(collection) || !((req.method === "POST" && !id) ||
      (["PUT", "DELETE"].includes(req.method) && id))) {
    reply(404, { error: "Không tìm thấy danh mục." }); return true;
  }
  let body = "", large = false;
  req.setEncoding("utf8");
  req.on("data", chunk => { if (!large) { body += chunk; if (body.length > 30000) { large = true; body = ""; } } });
  req.on("end", () => {
    if (large) return reply(413, { error: "Bản ghi quá dài." });
    let input = {};
    try { if (body) input = JSON.parse(body); } catch (_) { return reply(400, { error: "Dữ liệu chưa hợp lệ." }); }
    try {
      const db = read(), list = db[collection] || (db[collection] = []);
      const index = list.findIndex(x => x.id === id);
      if (id && index < 0) return reply(404, { error: "Không tìm thấy bản ghi." });
      if (req.method === "DELETE") { list.splice(index, 1); save(db); return reply(200, { id }); }
      if (!input || typeof input !== "object" || Array.isArray(input)) return reply(400, { error: "Bản ghi chưa hợp lệ." });
      const now = new Date().toISOString();
      const proposed = typeof input.id === "string" && /^[a-zA-Z0-9_-]+$/.test(input.id) ? input.id : "";
      if (!id && proposed && list.some(x => x.id === proposed)) return reply(409, { error: "Mã đã tồn tại." });
      const item = { ...input, id: id || proposed || crypto.randomBytes(10).toString("hex"),
        createdAt: id ? list[index].createdAt : now, updatedAt: now };
      if (collection === "organModels") item.key = item.id;
      if (id) list[index] = item; else list.push(item);
      save(db); reply(id ? 200 : 201, item);
    } catch (_) { reply(500, { error: "Không lưu được học liệu." }); }
  });
  return true;
}
module.exports = { handle };
