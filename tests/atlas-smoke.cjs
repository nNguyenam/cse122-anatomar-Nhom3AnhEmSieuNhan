const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const root = path.resolve(__dirname,".."), mem = new Map();
const localStorage = {getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)};
const ctx = vm.createContext({window:{},localStorage,navigator:{},location:{protocol:"file:"},console});
for (const f of ["js/data/lessons.js","js/data/questions.js","js/data/curriculum.js","js/data/body-atlas.js",
  "js/shared/store.js","js/shared/diagrams.js","js/shared/study-diagrams.js","js/shared/views.js",
  "js/shared/body-atlas.js","js/shared/bodyhub.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),ctx,{filename:f});
}
const w=ctx.window, lessons=new Set(w.DATA_LESSONS.lessons.map(l=>l.id)), ids=new Set();
assert.equal(w.BODY_ATLAS.length,11);
for (const system of w.BODY_ATLAS) {
  assert(system.organs.length > 0);
  for (const o of system.organs) {
    assert(!ids.has(o.id),"duplicate "+o.id); ids.add(o.id);
    assert(o.name && o.pos && o.fn && o.art.includes("atlas-"),o.id);
    if (o.lesson) assert(lessons.has(o.lesson),o.id+" lesson");
  }
}
const svg=w.BodyHub.render("svg");
assert(svg.includes("#/co-the-nguoi/body") && svg.includes("#/co-the-nguoi/svg"));
assert(svg.includes("Sơ đồ cơ thể người SVG") && svg.includes("data-atlas-system"));
assert(svg.includes("data-atlas-organ=\"heart\""));
console.log("Body atlas checks passed: "+w.BODY_ATLAS.length+" systems, "+ids.size+" structures.");
