const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");
const root = path.resolve(__dirname, "..");
const storage = new Map();
const localStorage = {
  getItem: k => storage.get(k) ?? null,
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: k => storage.delete(k)
};
const ctx = vm.createContext({ window: {}, localStorage, console, navigator: {}, location: { protocol: "file:" } });
const files = [
  "js/data/lessons.js", "js/data/questions.js", "js/data/curriculum.js",
  "js/shared/store.js", "js/shared/diagrams.js", "js/shared/study-diagrams.js",
  "js/student/quiz.js", "js/shared/views.js", "js/visitor/auth.js","js/teacher/dashboard.js", "js/admin/dashboard.js",
  "js/shared/learning-studio.js", "js/shared/suggestions.js", "js/visitor/home.js"
];
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const w = ctx.window;
w.Illustrations3D = { heroHTML: () => "", diagramHTML: () => "" };
w.LessonModels = { html: () => "", keyFor: () => "" };
w.Body3D = { render: () => '<div id="body3dStage"></div>' };
const current = w.Store.currentUser;
w.Store.currentUser = () => null;
assert(w.RoleHome.home().includes("Học giải phẫu người"));
assert(w.RoleHome.home().includes("body3dStage"));
assert(!w.RoleHome.home().includes("suggestionForm"));
assert(w.Suggestions.form().includes("suggestionForm"));
assert(fs.readFileSync(path.join(root, "index.html"), "utf8").includes('href="#/de-xuat-hoc-lieu"'));
const users = w.Store.allUsers();
for (const role of ["student", "teacher", "admin"]) {
  const user = users.find(u => u.role === role);
  assert(user, "missing fixture " + role);
  w.Store.currentUser = () => user;
  const html = w.RoleHome.home();
  assert(html.length > 100);
  if (role === "teacher") assert(w.TeacherViews.teacher().includes("Học liệu SVG") && w.TeacherViews.teacher().includes("Đề xuất từ khách"));
  if (role === "admin") assert(w.AdminViews.render().includes("Bảng điều khiển hệ thống") && w.AdminViews.render().includes("Đề xuất từ khách"));
}
w.Store.currentUser = current;
const id = w.Store.getAllLessons()[0].id;
const shapes = [{ name: 'Cấu trúc "A"', pos: "Ngực", fn: "Mô tả", type: "ellipse", x: 10, y: 20, w: 80, h: 40, color: "#abcdef" }];
localStorage.setItem("anatomar_studio_svg", JSON.stringify({ [id]: shapes }));
w.LearningStudio.syncDiagrams();
assert(w.Diagrams.forLesson(id).includes("<ellipse"));
assert(w.Diagrams.forLesson(id).includes("&quot;A&quot;"));
assert.equal(w.Diagrams.PARTS_DB[id][0].name, shapes[0].name);
assert(w.Views.lessonDetail(id).includes("studio-0"));
assert(w.LearningStudio.svgEditor().includes("Dựng học liệu SVG"));
console.log("Workspace smoke checks passed.");
