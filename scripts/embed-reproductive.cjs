const fs=require("fs");
for(const name of ["male_reproductive_system","female_reproductive_web"]){
 const file="assets/models/"+name+".glb",b=fs.readFileSync(file);
 if(b.toString("ascii",0,4)!=="glTF"||b.readUInt32LE(8)!==b.length)throw Error("GLB không hợp lệ");
 fs.writeFileSync(file+".js","window.__GLB_DATA__=window.__GLB_DATA__||{};window.__GLB_DATA__["+JSON.stringify(file)+"]="+JSON.stringify(b.toString("base64"))+";\n");
 console.log(file+".js");
}
