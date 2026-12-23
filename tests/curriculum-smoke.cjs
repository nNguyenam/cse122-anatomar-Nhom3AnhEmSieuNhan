const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");
const root = path.resolve(__dirname, "..");
const storage = new Map();
const localStorage = {
  getItem: k => storage.has(k) ? storage.get(k) : null,
  setItem: (k,v) => storage.set(k,String(v)),
  removeItem: k => storage.delete(k),
};
const ctx = vm.createContext({window:{}, localStorage, console, navigator:{}, location:{protocol:"file:"}});
ctx.window.window = ctx.window;
function load(f) { vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),ctx,{filename:f}); }
[
 "js/data/lessons.js","js/data/questions.js","js/data/curriculum.js",
 "js/shared/store.js","js/shared/diagrams.js","js/shared/study-diagrams.js",
 "js/shared/engine3d.js","js/shared/models3d.js","js/shared/lesson-models.js",
 "js/student/quiz.js","js/student/flashcards.js","js/shared/views.js"
].forEach(load);
const w=ctx.window, D=w.DATA_LESSONS, Q=w.DATA_QUESTIONS;
const ids=new Set(D.lessons.map(l=>l.id)), chapters=new Set(D.chapters.map(c=>c.id));
assert.equal(ids.size,D.lessons.length,"duplicate lesson");
const membership=D.chapters.flatMap(c=>Array.from(c.lessons));
assert.equal(membership.length,new Set(membership).size,"duplicate chapter membership");
assert.equal(membership.length,ids.size,"unassigned lesson");
for(const l of D.lessons){
 assert(chapters.has(l.chapterId),l.id+" chapter");
 assert(membership.includes(l.id),l.id+" missing from chapter");
 assert(w.Diagrams.PARTS_DB[l.id]?.length,l.id+" SVG parts");
 assert(w.Diagrams.forLesson(l.id).includes("<svg"),l.id+" SVG");
 const key=w.LessonModels.keyFor(l.id);
 if(key) assert(w.Store.getModelsLibrary().some(m=>m.key===key),l.id+" model "+key);
 else assert(["than-kinh-mat","than-kinh-tai"].includes(l.id),l.id+" missing model");
 const set=w.Quiz.getSet(l.id);
 assert(set?.questions.length,l.id+" quiz");
 for(const q of set.questions) assert(q.c>=0 && q.c<q.a.length,l.id+" answer");
}
for(const l of w.Curriculum.added){
 assert(w.Flashcards.CARDS.filter(c=>c.lesson===l.id).length===3,l.id+" flashcards");
 assert(w.Quiz.getSet(l.id).questions.length===4,l.id+" quiz count");
 if(w.LessonModels.keyFor(l.id)) assert(w.Views.lessonDetail(l.id).includes("data-lesson-model"),l.id+" model HTML");
 else assert(w.Views.lessonDetail(l.id).includes("sơ đồ SVG"),l.id+" SVG notice");
}
for(const m of w.Store.getModelsLibrary()){
 const file=path.join(root,m.url);
 assert(fs.existsSync(file),m.key+" missing file");
 assert(fs.existsSync(file+".js"),m.key+" missing file fallback");
 const fd=fs.openSync(file,"r"),h=Buffer.alloc(4);fs.readSync(fd,h);fs.closeSync(fd);
 assert.equal(h.toString(),"glTF",m.key+" invalid GLB");
}
for(const c of D.chapters) assert(w.Quiz.getSet("chuong-"+c.id),c.id+" chapter quiz");
console.log(JSON.stringify({chapters:D.chapters.length,lessons:D.lessons.length,newLessons:w.Curriculum.added.length,newQuestions:w.Curriculum.added.length*4,newCards:w.Curriculum.added.length*3,models:w.Store.getModelsLibrary().length}));
