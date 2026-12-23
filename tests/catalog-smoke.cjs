const fs = require("fs"), path = require("path"), os = require("os"), vm = require("vm"), assert = require("assert"), http = require("http");
const root = path.resolve(__dirname, "..");
const db = JSON.parse(fs.readFileSync(path.join(root,"db.json"),"utf8"));
for (const key of ["users","bodySystems","organs","organModels","quizQuestions","quizAttempts","flashcards","memorizedMarkers"]) {
  assert(db[key].length >= 5, key);
  db[key].forEach(x => assert(x.id && x.createdAt && x.updatedAt, key + " metadata"));
}
const mem = new Map();
const localStorage = { getItem:k => mem.get(k) ?? null, setItem:(k,v) => mem.set(k,String(v)), removeItem:k => mem.delete(k) };
const ctx = vm.createContext({ window:{}, localStorage, navigator:{}, location:{protocol:"http:"}, console,
  fetch: async url => url === "/api/catalog" ? {ok:false} : {ok:true,json:async()=>JSON.parse(JSON.stringify(db))} });
for (const f of ["js/data/lessons.js","js/data/questions.js","js/data/curriculum.js","js/shared/store.js",
  "js/shared/views.js","js/student/flashcards.js","js/shared/catalog.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root,f),"utf8"),ctx,{filename:f});
}
async function client() {
  const c = ctx.window.Catalog;
  await c.init();
  const setId = ctx.window.DATA_QUESTIONS.sets[0].id;
  await c.save("quizQuestions","test-question",{setId,q:"Câu hỏi thử",a:["A","B"],c:0,e:"Giải thích"});
  assert(ctx.window.DATA_QUESTIONS.sets[0].questions.some(q => q.id === "test-question"));
  await c.save("quizQuestions","test-question",{q:"Câu hỏi đã sửa"});
  assert.equal(c.list("quizQuestions").find(q=>q.id==="test-question").q,"Câu hỏi đã sửa");
  await c.remove("quizQuestions","test-question");
  assert(!ctx.window.DATA_QUESTIONS.sets[0].questions.some(q => q.id === "test-question"));
  await c.save("flashcards","test-card",{title:"Thẻ thử",deck:"co",lesson:"tim",pos:"Vị trí",fn:"Chức năng"});
  assert(ctx.window.Flashcards.CARDS.some(x => x.id === "test-card"));
  await c.remove("flashcards","test-card");
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(),"anomar-catalog-test-"));
fs.copyFileSync(path.join(root,"catalog-data.js"),path.join(dir,"catalog-data.js"));
fs.copyFileSync(path.join(root,"db.json"),path.join(dir,"db.json"));
const {handle} = require(path.join(dir,"catalog-data.js"));
const server = http.createServer((req,res) => { if (!handle(req,res)) {res.writeHead(404);res.end();} });
function request(method,route,data) {
  return new Promise((resolve,reject) => {
    const req=http.request({host:"127.0.0.1",port:server.address().port,method,path:route,headers:{"Content-Type":"application/json"}},res=>{
      let s="";res.on("data",c=>s+=c);res.on("end",()=>resolve({status:res.statusCode,body:JSON.parse(s)}));
    });req.on("error",reject);req.end(data ? JSON.stringify(data) : undefined);
  });
}
server.listen(0,"127.0.0.1",async()=>{
  try {
    await client();
    const created=await request("POST","/api/catalog/organs",{id:"test-organ",name:"Cơ quan thử"});
    assert.equal(created.status,201);assert(created.body.createdAt);
    const changed=await request("PUT","/api/catalog/organs/test-organ",{name:"Đã sửa"});
    assert.equal(changed.body.name,"Đã sửa");assert.equal(changed.body.createdAt,created.body.createdAt);
    assert.equal((await request("DELETE","/api/catalog/organs/test-organ")).status,200);
    const list=await request("GET","/api/catalog");
    assert(!list.body.organs.some(x=>x.id==="test-organ"));
    console.log("Catalog CRUD checks passed.");
  } catch(e) { console.error(e);process.exitCode=1; }
  finally {server.close(()=>fs.rmSync(dir,{recursive:true,force:true}));}
});
