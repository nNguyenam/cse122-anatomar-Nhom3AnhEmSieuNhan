/* Tạo bản dữ liệu học liệu ban đầu từ các bài và thẻ hiện có. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const root = path.resolve(__dirname, "..");
const mem = new Map();
const localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k,v) => mem.set(k,String(v)), removeItem: k => mem.delete(k) };
const ctx = vm.createContext({ window: {}, localStorage, console, navigator: {}, location: { protocol: "file:" } });
for (const f of ["js/data/lessons.js","js/data/questions.js","js/data/curriculum.js","js/shared/store.js","js/shared/views.js","js/student/flashcards.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),ctx,{filename:f});
}
const w = ctx.window, stamp = "2026-01-01T00:00:00.000Z";
const record = (x, id) => ({ ...x, id, createdAt: stamp, updatedAt: stamp });
const models = Array.from(w.Store.getModelsLibrary(), m => record(m, m.key));
const organKeys = ["heart","lungs","brain","liver","kidney","stomach","pancreas","alveoli","reproductive-male","reproductive-female"];
const users = Array.from({length: 5}, (_,i) => record({ name: "Sinh viên mẫu " + (i+1), role: "student", sample: true }, "sample-user-" + (i+1)));
const db = {
  version: 1,
  users,
  bodySystems: Array.from(w.Store.getOrganSystems(), s => record(s,s.id)),
  organs: models.filter(m => organKeys.includes(m.key)).map(m => record({ name:m.name, desc:m.desc, lesson:m.lesson, model:m.key },m.key)),
  organModels: models,
  quizQuestions: Array.from(w.DATA_QUESTIONS.sets).flatMap(s => Array.from(s.questions, (q,i) =>
    record({ ...q, setId:s.id }, s.id + "-q" + (i+1)))),
  flashcards: Array.from(w.Flashcards.CARDS, c => record(c,c.id)),
  quizAttempts: users.map((u,i) => record({ userId:u.id, setId:"tim", correct:i+3, total:10, sample:true }, "sample-attempt-" + (i+1))),
  memorizedMarkers: users.map((u,i) => record({ userId:u.id, cardId:"fc-tim", sample:true }, "sample-marker-" + (i+1)))
};
fs.writeFileSync(path.join(root,"db.json"), JSON.stringify(db,null,2) + "\n");
console.log("Đã tạo db.json.");
