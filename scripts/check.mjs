import assert from "node:assert/strict";
import {createBookPlan, TRIM_SIZES, readCode, occurrences, deduce, pagePlanFor, manifestFor, bookPlanFromManifest} from "../src/puzzle-engine.js";
import {validatePuzzle} from "../src/search-engine.js";
import {settings} from "../src/cases.js";
import {bookPages, pageTrimInsets} from "../src/book-interior.js";
import {kdpUploadSheet} from "../src/kdp-upload.js";
import {zipFiles} from "../src/zip-files.js";

const grids=new Set(), lengths={easy:9,medium:12,hard:15};
for(const setting of ["mixed",...Object.keys(settings)]){
  for(const difficulty of Object.keys(lengths)){
    for(let volume=1; volume<=10; volume++){
      const plan=createBookPlan({setting,difficulty,volume});
      assert.equal(new Set(plan.cases.map(c=>c.story)).size,12);
      for(const c of plan.cases){
        const codes=c.puzzles.map(readCode);
        assert.deepEqual(deduce(c.groups,codes),c.truth.map(v=>[v]));
        for (const [i,p] of c.puzzles.entries()){
          const incomplete=[...codes];incomplete[i]=null;
          assert.equal(deduce(c.groups,incomplete)[Math.floor(i/2)].length,2,"Each clue must be necessary");
          assert.equal(codes[i],p.code);
          assert.equal(p.words.length,lengths[difficulty]);
          assert.ok(validatePuzzle(p));
          assert.equal(p.keys.length,new Set(p.keys).size);
          assert.ok(!grids.has(p.signature),"Repeated puzzle");
          grids.add(p.signature);
          for (const {word,path} of p.words) {
            assert.equal(occurrences(p.grid,word),1,word);
            const dr=path[1].row-path[0].row,dc=path[1].col-path[0].col;
            assert.ok(path.every((a,k)=>a.row===path[0].row+dr*k && a.col===path[0].col+dc*k));
            if(difficulty==="easy")assert.ok(dr+dc===1 && dr>=0 && dc>=0);
            if(difficulty==="medium")assert.ok(dc===1 || dr===1 && dc===0);
          }
        }
      }
    }
  }
}
console.log("Unique grids checked:",grids.size);
for(const trim in TRIM_SIZES) for(const bleed of ["none","full"])for(const ink of ["bw","color"]){
  const pages=pagePlanFor({trim,ink,bleed,caseCount:2});
  if(!pages.maxPages){assert.throws(()=>createBookPlan({trim,ink,bleed}));continue}
  const plan=createBookPlan({trim,ink,bleed,caseCount:2});
  assert.equal(pages.pageCount%2,0);
  assert.ok(pages.pageCount>=pages.minimumPages&&pages.pageCount<=pages.maxPages);
  assert.equal(bookPages(plan).length,pages.pageCount);
  assert.ok(Math.abs(pages.paper.width-pages.trim.width-(bleed==="full"?.125:0))<1e-6);
  assert.equal(pageTrimInsets(pages,1).right,pageTrimInsets(pages,2).left);
  assert.equal(kdpUploadSheet(plan).pages.length,2);
}
const p=createBookPlan();
assert.equal(bookPages(p).length,128);
assert.equal(p.puzzles.length,72);
const changed=createBookPlan({variants:[1],edits:{0:{title:"A & B",cast:["New Name"]}}});
assert.notEqual(p.puzzles[0].signature,changed.puzzles[0].signature);
assert.equal(p.puzzles[0].code,changed.puzzles[0].code);
assert.deepEqual(p.puzzles.slice(1),changed.puzzles.slice(1));
assert.ok(bookPages(changed)[6].includes("A &amp; B"));
const manifest=JSON.parse(JSON.stringify(manifestFor(changed)));
assert.deepEqual(bookPlanFromManifest(manifest),changed);
manifest.fingerprints[1]++;
assert.throws(()=>bookPlanFromManifest(manifest));
assert.throws(()=>createBookPlan({edits:{0:{cast:["One","one"]}}}));
const zip=await zipFiles([{name:"demo.pdf",blob:new Blob(["pdf"])}]);
assert.equal(await zip.slice(0,2).text(),"PK");
console.log("Page plans, bleed, editing, regeneration, manifests and ZIP checks passed.");

