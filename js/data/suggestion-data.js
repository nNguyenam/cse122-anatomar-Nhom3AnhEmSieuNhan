/* Lưu đề xuất học liệu dùng chung cho máy chủ AnatomAR. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const directory = path.join(__dirname, "..", "..", ".data");
const file = path.join(directory, "suggestions.json");
function read() {
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
}
function save(list) {
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(list, null, 2), "utf8");
}
function handle(req, res) {
  const match = /^\/api\/suggestions(?:\/([a-z0-9]+))?$/.exec(req.url.split("?")[0]);
  if (!match) return false;
  function reply(code, value) {
    res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(value));
  }
  if (req.method === "GET" && !match[1]) {
    try { reply(200, read()); } catch (_) { reply(500, { error: "Không đọc được đề xuất." }); }
    return true;
  }
  if (!((req.method === "POST" && !match[1]) || (req.method === "PATCH" && match[1]))) {
    reply(405, { error: "Phương thức không hỗ trợ." }); return true;
  }
  let body = "", tooLarge = false;
  req.setEncoding("utf8");
  req.on("data", chunk => {
    if (tooLarge) return;
    body += chunk;
    if (body.length > 10000) { tooLarge = true; body = ""; }
  });
  req.on("end", () => {
    if (tooLarge) return reply(413, { error: "Nội dung quá dài." });
    let data;
    try { data = JSON.parse(body); } catch (_) { return reply(400, { error: "Nội dung chưa hợp lệ." }); }
    try {
      const list = read();
      if (req.method === "POST") {
        const title = String(data.title || "").trim(), description = String(data.description || "").trim();
        if (!["material", "lesson", "system"].includes(data.type) ||
            !["teacher", "admin", "both"].includes(data.recipient) ||
            !title || title.length > 160 || !description || description.length > 3000) {
          return reply(400, { error: "Đề xuất chưa hợp lệ." });
        }
        const item = { id: crypto.randomBytes(12).toString("hex"), type: data.type, recipient: data.recipient, title, description, time: Date.now(), status: "pending" };
        list.unshift(item); save(list); return reply(201, [item]);
      }
      const item = list.find(x => x.id === match[1]);
      if (!item) return reply(404, { error: "Không tìm thấy đề xuất." });
      if (!["accepted", "rejected"].includes(data.status)) return reply(400, { error: "Trạng thái chưa hợp lệ." });
      item.status = data.status; save(list); reply(200, [item]);
    } catch (_) { reply(500, { error: "Không lưu được đề xuất." }); }
  });
  return true;
}
module.exports = { handle };
