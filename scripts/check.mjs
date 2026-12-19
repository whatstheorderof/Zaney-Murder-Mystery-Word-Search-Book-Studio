import assert from "node:assert/strict";
import {createBookPlan, storyChoices, TRIM_SIZES, readCode, occurrences, deduce, pagePlanFor, manifestFor, bookPlanFromManifest} from "../src/puzzle-engine.js";
import {validatePuzzle} from "../src/search-engine.js";
import {settings,settingOptions,destinations} from "../src/cases.js";
import {bookPages, pageTrimInsets} from "../src/book-interior.js";
import {kdpUploadSheet} from "../src/kdp-upload.js";
import {zipFiles} from "../src/zip-files.js";

const grids=new Set(), lengths={easy:9,medium:12,hard:15};
for(const setting of Object.keys(settingOptions)){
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


import {characters,profiles,panoramas,composition,MIN_PPI} from "../src/artwork.js";
import {readFileSync} from "node:fs";
assert.equal(new Set([...characters,...profiles].map(person=>person.name)).size,224);
assert.equal(new Set(p.cases.flatMap(c=>c.faces)).size,48);
assert.equal(new Set(p.cases.map(c=>c.scene)).size,12);
const second=createBookPlan({volume:2});
assert.equal(new Set([p,second].flatMap(b=>b.cases.flatMap(c=>c.groups[0].map(s=>s.name)))).size,96);
assert.equal(new Set([...p.cases,...second.cases].map(c=>c.story)).size,24);
for(const item of [...characters,...panoramas]){
  const bytes=readFileSync(new URL(item.url));
  assert.equal(readFileSync(new URL(item.preview)).toString("ascii",8,12),"WEBP");
  assert.equal(bytes.readUInt32BE(16),item.fileWidth);
  assert.equal(bytes.readUInt32BE(20),item.fileHeight);
  assert.ok(item.x>=0&&item.y>=0&&item.x+item.width<=item.fileWidth&&item.y+item.height<=item.fileHeight);
}
assert.equal(panoramas.length,32);
assert.equal(characters.length,112);
const series=Array.from({length:8},(_,i)=>createBookPlan({volume:i+1}));
const allCases=series.flatMap(book=>book.cases);
assert.equal(new Set(allCases.map(c=>c.story)).size,96);
assert.equal(new Set(allCases.map(c=>c.scene)).size,32);
assert.equal(new Set(allCases.flatMap(c=>c.faces)).size,112);
assert.equal(new Set(allCases.map(c=>c.site)).size,8);
for(const company of ["new","original"]){
  const roster=company==="new"?profiles:characters;
  const cast=series.slice(0,3).flatMap(({config})=>createBookPlan({...config,company}).cases);
  assert.equal(new Set(cast.flatMap(c=>c.faces)).size,112);
  for(const c of cast)assert.deepEqual(c.groups[0].map(p=>p.name),c.faces.map(id=>roster[id].name));
}
for(const c of allCases){
  assert.equal(panoramas[c.scene].setting,c.setting);
  assert.equal(c.site,destinations[c.setting].site);
  assert.deepEqual(c.groups[1].map(r=>r.name),destinations[c.setting].rooms);
}
for(const [setting,{scene}] of Object.entries(settings)){
  const bank=storyChoices(scene);
  assert.equal(new Set(bank.map(([title])=>title)).size,20);
  assert.ok(bank.every(([title,story])=>title.length<=42&&story.length<=280));
  const single=createBookPlan({setting});
  assert.ok(single.cases.every(c=>c.setting===scene&&panoramas[c.scene].setting===scene));
  assert.deepEqual(single.cases.map(c=>c.story),bank.slice(0,12).map(([,story])=>story));
}
const discover=createBookPlan({setting:"discover"});
assert.deepEqual(discover.cases.map(c=>c.scene),Array.from({length:12},(_,i)=>20+i));
assert.equal(new Set(discover.cases.flatMap(c=>c.faces).filter(id=>id>=80)).size,32);
assert.ok(discover.cases.every(c=>c.setting>=4));
assert.ok(createBookPlan({setting:"heritage"}).cases.every(c=>c.setting<4));
const moved=createBookPlan({edits:{0:{location:7}}});
assert.equal(moved.cases[0].setting,7);
assert.equal(panoramas[moved.cases[0].scene].setting,7);
assert.deepEqual(moved.cases[0].faces,p.cases[0].faces);
assert.deepEqual(moved.cases[0].groups[0].map(x=>x.name),p.cases[0].groups[0].map(x=>x.name));
assert.ok(moved.cases[0].puzzles.every((puzzle,i)=>puzzle.signature!==p.puzzles[i].signature));
assert.deepEqual(moved.cases.slice(1),p.cases.slice(1));
assert.deepEqual(bookPlanFromManifest(manifestFor(moved)),moved);
assert.deepEqual(createBookPlan({edits:{0:{story:"A mystery of my own."}}}).puzzles,p.puzzles);
for(const [scene] of panoramas.entries()){
  const chosen=profiles.slice((scene%28)*4,(scene%28)*4+4);
  const edits={0:{scene,faces:chosen.map(p=>p.id),cast:chosen.map(p=>p.name),roles:chosen.map(p=>p.role)}};
  const edited=createBookPlan({edits});
  assert.deepEqual(edited.puzzles,p.puzzles);
  assert.equal(edited.cases[0].scene,scene);
  assert.equal(edited.cases[0].groups[0][0].role,chosen[0].role);
  assert.ok(bookPages(edited)[13].includes(chosen[0].name));
  assert.ok(bookPages(edited)[105].includes(edited.cases[0].truth[0].name));
  const saved=JSON.parse(JSON.stringify(manifestFor(edited)));
  assert.deepEqual(bookPlanFromManifest(saved),edited);
  saved.config.edits[0].scene=(scene+1)%panoramas.length;
  assert.throws(()=>bookPlanFromManifest(saved));
}
for(const edit of [{faces:[3,3]},{faces:[-2]},{scene:32},{location:8},{location:"museum"},{scene:"url"}])
  assert.throws(()=>createBookPlan({edits:{0:edit}}));
assert.ok(!bookPages(createBookPlan({portraits:"hide"}))[6].includes('data-art="portrait"'));
assert.ok(bookPages(createBookPlan({edits:{0:{roles:["A < B"]}}}))[6].includes("A &lt; B"));
assert.ok(createBookPlan({sceneStyle:"sketch"}).cases.every(c=>c.scene>=4));
assert.ok(createBookPlan({sceneStyle:"classic"}).cases.every(c=>c.scene===panoramas.find(p=>p.setting===c.setting).id));
const legacy=bookPlanFromManifest(JSON.parse(readFileSync(new URL("./v1-sample.json",import.meta.url))));
assert.equal(legacy.config.edition,1);
assert.equal(legacy.config.portraits,"hide");
assert.deepEqual(legacy.puzzles,createBookPlan({edition:3}).puzzles);
assert.deepEqual(bookPlanFromManifest(manifestFor(legacy)),legacy);
const prior=bookPlanFromManifest(JSON.parse(readFileSync(new URL("./v2-sample.json",import.meta.url))));
assert.equal(prior.config.edition,2);
assert.equal(prior.config.company,"auto");
assert.equal(prior.config.sceneStyle,"varied");
assert.deepEqual(prior.puzzles,createBookPlan({edition:3,volume:3}).puzzles);
const previous=bookPlanFromManifest(JSON.parse(readFileSync(new URL("./v3-sample.json",import.meta.url))));
assert.equal(previous.config.edition,3);
assert.equal(previous.config.company,"ensemble");
assert.deepEqual(bookPlanFromManifest(manifestFor(previous)),previous);
console.log("Portrait, panorama, character, proof and legacy manifest checks passed.");

import {kdpFilenames,kdpBookDetails} from "../src/kdp-upload.js";
assert.equal(p.config.bleed,"full");
assert.equal(p.config.binding,"safe");
assert.equal(p.pages.panorama.inside,.375);
assert.deepEqual(p.pages.paper,{width:7.125,height:10.25});
assert.deepEqual(kdpUploadSheet(p).plan.pages.paper,{width:8.5,height:11});
for(const character of characters)assert.equal(character.width,627);
const editions=new Set();
for(const trim of Object.keys(TRIM_SIZES)) {
  for(const [bleed,binding] of [["none","safe"],["full","safe"],["full","edge"]]){
    const plan=createBookPlan({trim,bleed,binding});
    const {pages,config}=plan;
    for(const [index,scene] of panoramas.entries()){
      const layout=composition(pages,index);
      assert.ok(layout.ppi>=MIN_PPI);
      assert.ok(scene.width/layout.sceneWidth>=MIN_PPI);
      assert.equal(layout.sceneWidth,pages.paper.width-pages.panorama.inside-pages.panorama.outside);
      assert.ok(Math.abs(layout.sceneWidth+pages.panorama.inside+pages.panorama.outside-pages.paper.width)<1e-6);
    }
    const opener=bookPages(plan)[6];
    assert.ok(!opener.includes("/previews/"));
    assert.equal(opener.match(/data-art="scene"/g).length,1);
    assert.ok(!opener.includes('data-art="detail"'));
    const extra=bleed==="full"?.125:0;
    assert.deepEqual(pageTrimInsets(pages,1),{left:0,right:extra,top:extra,bottom:extra});
    assert.deepEqual(pageTrimInsets(pages,2),{left:extra,right:0,top:extra,bottom:extra});
    assert.equal(pages.panorama.inside,extra?(binding==="safe"?pages.margins.minimumGutter:0):pages.margins.inside);
    assert.equal(pages.panorama.outside,extra||pages.margins.outside);
    assert.ok(pages.margins.inside>=pages.margins.minimumGutter);
    assert.ok(pages.margins.outside>=pages.margins.minimumOutside);
    assert.ok(pages.margins.top>=pages.margins.minimumOutside);
    assert.ok(pages.margins.bottom>=pages.margins.minimumOutside);
    assert.equal(kdpBookDetails(plan).bleed,extra?"Bleed (PDF only)":"No bleed");
    assert.deepEqual(manifestFor(plan).fingerprints,manifestFor(p).fingerprints);
    if(trim==="7x10"){
      editions.add(kdpFilenames(config).package);
      assert.deepEqual(bookPlanFromManifest(manifestFor(plan)),plan);
    }
  }
}
assert.equal(editions.size,3);
console.log("Bleed, mirrored trim, binding protection, filenames and unchanged grids passed.");
