const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const http = require("http");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "anatomar-test-"));
fs.copyFileSync(path.join(__dirname, "..", "suggestion-data.js"), path.join(dir, "suggestion-data.js"));
const { handle } = require(path.join(dir, "suggestion-data.js"));
const server = http.createServer((req, res) => { if (!handle(req, res)) { res.writeHead(404); res.end(); } });
function request(method, route, data) {
  return new Promise((resolve, reject) => {
    const req = http.request({ port: server.address().port, host: "127.0.0.1", method, path: route,
      headers: { "Content-Type": "application/json" } }, res => {
      let body = "";
      res.on("data", c => body += c);
      res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
    });
    req.on("error", reject);
    req.end(data ? JSON.stringify(data) : undefined);
  });
}
server.listen(0, "127.0.0.1", async () => {
  try {
    const created = await request("POST", "/api/suggestions", {
      type: "system", recipient: "both", title: "Hệ hô hấp", description: "Đề xuất bài học mới."
    });
    assert.equal(created.status, 201);
    const id = created.body[0].id;
    const reviewed = await request("PATCH", "/api/suggestions/" + id, { status: "accepted" });
    assert.equal(reviewed.body[0].status, "accepted");
    const list = await request("GET", "/api/suggestions");
    assert.equal(list.body[0].title, "Hệ hô hấp");
    assert.equal(list.body[0].status, "accepted");
    console.log("Suggestion persistence checks passed.");
  } catch (err) { console.error(err); process.exitCode = 1; }
  finally { server.close(() => fs.rmSync(dir, { recursive: true, force: true })); }
});
