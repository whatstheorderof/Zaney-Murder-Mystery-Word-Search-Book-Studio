import {chooseCast,chooseScene} from "./src/editor.js?v=240";
import {sceneStyles,composition,characters,panoramas} from "./src/artwork.js?v=240";
import {createBookPlan,storyChoices,manifestFor,bookPlanFromManifest,TRIM_SIZES,DIFFICULTIES,STYLE_PACKS,BRAND_STYLES,slugify} from "./src/puzzle-engine.js?v=240";
import {settingOptions,destinations} from "./src/cases.js?v=240";
import {bookPages,escapeHtml as h,printPageStyle,pad} from "./src/book-interior.js?v=240";
import {kdpFilenames} from "./src/kdp-upload.js?v=240";
import {icon} from "./src/icons.js?v=240";

const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const form=$("#config"), modal=$("#modal"), stage=$("#book-preview"), paper=$("#paper");
for(const el of $$("[data-icon]"))el.outerHTML=icon(el.dataset.icon);
for(const b of $$("button"))b.setAttribute("aria-label",b.title||b.innerText.trim());
const storeKey="zaney-mystery-v1:";
function read(key,fallback){try{return JSON.parse(localStorage.getItem(storeKey+key))??fallback}catch{return fallback}}
function write(key,value){
  try{localStorage.setItem(storeKey+key,JSON.stringify(value));return true}
  catch{notice("Storage unavailable. Export a manifest to keep this book.");return false}
}
let timer;
function notice(msg){
  clearTimeout(timer);$("#toast").textContent=msg;$("#toast").hidden=false;
  timer=setTimeout(()=>$("#toast").hidden=true,4500);
}
let plan,html,page=7,zoom=0,scale=1,spread=false,trimView=false,guides=false,files={},activeId=null,busy=false;
let library=read("library",[]);
function apply(next,p=focusedPage,reform=true){
  plan=next;html=bookPages(plan);files={};
  if(reform)controls();
  $("#size").textContent=printPageStyle(plan);
  write("draft",{manifest:manifestFor(plan),activeId});
  go(p);
}
const input=(label,key,max,c=plan.config)=>`<label>${label}<input name="${key}" maxlength="${max}" value="${h(c[key])}"></label>`;
const pick=(label,key,options,disabled=[])=>`<label>${label}<select name="${key}">${Object.entries(options).map(([id,o])=>`<option value="${id}" ${plan.config[key]===id?"selected":""} ${disabled.includes(id)?"disabled":""}>${h(o.label||o)}</option>`).join("")}</select></label>`;
const number=(label,key,min,max)=>`<label>${label}<input type="number" name="${key}" min="${min}" max="${max}" value="${plan.config[key]}"></label>`;
const accordion=(name,title,inside)=>`<details id="${name}"><summary>${title}${icon("down")}</summary><div class="fields">${inside}</div></details>`;
function controls(){
  const sites=new Set(plan.cases.map(k=>k.site)),views=new Set(plan.cases.map(k=>k.scene));
  const c=plan.config, open=$$("details[open]").map(x=>x.id), pos=$("#settings").scrollTop;
  form.innerHTML=`<section><h2>Book details</h2>
    ${input("Book title","title",92)}
    <div class="split">${input("Author","author",50)}${number("Volume","volume",1,999)}</div>
    ${accordion("metadata","Publishing details",pick("Subtitle","subtitleMode",{auto:"Automatic",manual:"Custom"})+(c.subtitleMode==="manual"?input("Custom subtitle","subtitle",104):`<p>${h(c.subtitle)}</p>`)+input("Series","series",64)+input("Imprint","imprint",60)+number("Copyright year","year",1900,2200))}
    </section><section><h2>Mystery collection</h2>
    ${pick("Setting","setting",c.edition<4?{...settingOptions,mixed:"Mixed settings · original four"}:settingOptions)}
    <p>${sites.size===1?h(plan.cases[0].site):sites.size+" locations"} · ${views.size} ${views.size===1?"view":"views"} in this book</p>
    <div class="step"><span>Cases</span><div><button type="button" data-act="fewer" aria-label="Fewer cases" ${c.caseCount<=(c.ink==="color"?7:2)?"disabled":""}>${icon("minus")}</button><input aria-label="Case count" type="number" min="${c.ink==="color"?7:2}" max="12" name="caseCount" value="${c.caseCount}"><button type="button" data-act="more" aria-label="More cases" ${c.caseCount>=12?"disabled":""}>${icon("plus")}</button></div></div>
    ${pick("Difficulty","difficulty",DIFFICULTIES)}
    ${c.difficulty==="ascending"?`<div class="levels">${["easy","medium","hard"].map(d=>`<label><input name="level" type="checkbox" value="${d}" ${c.ascendingLevels.includes(d)?"checked":""}>${DIFFICULTIES[d].label}</label>`).join("")}</div>`:`<p>${DIFFICULTIES[c.difficulty].description}</p>`}
    </section><section><h2>Illustrations</h2>
    ${c.edition<4?`<button type="button" class="secondary" data-act="upgrade">${c.edition===1?"Make illustrated copy":"Make expanded copy"}</button><p>Keeps the original in your library. The copy uses the new rotation of stories, searches and artwork with your edits.</p>`:""}
    ${pick("Character collection","company",{ensemble:c.edition<4?"Original 80 portraits":`All ${characters.length} portraits`,auto:"Original rotation",original:"Original cast",new:"New characters"})}
    ${pick("Panoramas","sceneStyle",sceneStyles)}
    ${pick("Suspect portraits","portraits",{show:"Show portraits",hide:"Names and roles only"})}
    <p>Full-width panoramas · ${Math.min(...plan.cases.map(c=>composition(plan.pages,c.scene).ppi))} PPI minimum at trim.</p>
    </section><section><h2>Print settings</h2>
    ${pick("Trim size","trim",TRIM_SIZES,c.ink==="color"?["8.27x11.69"]:[])}
    ${pick("Ink","ink",{bw:"Black & white",color:"Colour"},c.trim==="8.27x11.69"?["color"]:[])}
    <fieldset class="bleed-options"><legend>KDP bleed</legend>
      <div>${[["none","No bleed"],["full","Full bleed"]].map(([id,label])=>`<label><input type="radio" name="bleed" value="${id}" ${id===c.bleed?"checked":""}>${label}</label>`).join("")}</div>
      ${c.bleed==="full"?pick("Panorama at spine","binding",{safe:"Protect binding ("+plan.pages.margins.minimumGutter+" in)",edge:"Print to spine"}):""}
      <p>${c.bleed==="full"?"The scene reaches the outer cut. An extra 0.125 in extends past it. Select Bleed in KDP.":"Panoramas fill the width between the margins. Select No bleed in KDP."}</p>
      ${c.bleed==="full"&&c.binding==="edge"?"<p>Binding can hide part of the inner edge.</p>":""}
      <p><b>PDF</b> &nbsp;${plan.pages.paper.width} × ${plan.pages.paper.height} in</p>
    </fieldset>
    ${accordion("appearance","Typography & style",pick("Typography","stylePack",STYLE_PACKS)+`<div class="sample-font" style="font-family:${plan.typography.heading}">The case files</div>`+pick("Accent palette","brand",BRAND_STYLES)+(c.ink==="bw"?"<p>Accents print in grey with black ink.</p>":""))}
    </section><button type="button" class="secondary" data-act="duplicate">${icon("copy")}Create next volume</button>`;
  for(const id of open)$("#"+id).open=true;
  $("#settings").scrollTop=pos;
}
form.onsubmit=e=>e.preventDefault();
form.onchange=e=>{
  const field=e.target, key=field.name, c=plan.config;
  const data=new FormData(form);
  // Fixed difficulty hides the level checkboxes. Keep their last selection
  // so the other settings, including trim and bleed, remain editable.
  const config={...c,...Object.fromEntries(data),ascendingLevels:c.difficulty==="ascending"?data.getAll("level"):c.ascendingLevels};
  if(!config.ascendingLevels.length){field.checked=true;return notice("Keep at least one difficulty.")}
  if(!String(field.value).trim()&&key!=="subtitle"){field.value=c[key];return notice("Enter a value to update this field.")}
  if(key==="setting"&&Object.keys(c.edits).length){
    if(!confirm("Switching settings resets custom stories, characters and panoramas. Continue?"))return controls();
    config.edits={};
  }
  if(key==="setting"&&c.edition!==1)config.edition=4;
  if(key==="ink"&&field.value==="color"&&c.caseCount<7)notice("Adjusted to seven cases for the colour page minimum.");
  const target=["portraits","sceneStyle","company","binding","bleed"].includes(key)?(plan.cases.find(c=>focusedPage>=c.page&&focusedPage<c.page+8)?.page??7):["title","series","subtitle","subtitleMode","author","imprint"].includes(key)?1:key==="year"?2:key==="setting"||key==="volume"?7:key==="difficulty"||key==="level"?8:page;
  try{
    const next=createBookPlan(config);
    if(key!=="level")field.value=next.config[key];
    apply(next,target,!["title","series","subtitle","author","imprint","year"].includes(key))
  }
  catch(err){controls();notice(err.message)}
};
function outline(page){
  const scroll=$("#contents").scrollTop;
  const n=plan.cases.length,end=7+8*n;
  const link=(p,name,ic,current=false)=>`<button data-page="${p}" class="jump ${current?"current":""}">${icon(ic)}<span>${name}</span><small>${p}</small></button>`;
  const row=(p,t)=>`<button data-page="${p}" class="sub ${p===page?"here":""}"><span>${t}</span><small>${p}</small></button>`;
  $("#contents").innerHTML=link(1,"Front matter","open",page<7)+(page<7?["Title","Copyright","Instructions","Practice search","Case files","Notebook"].map((t,i)=>row(i+1,t)).join(""):"")+
    `<h2>Case files <span>${n}</span></h2>`+plan.cases.map((c,i)=>{
      const active=page>=c.page&&page<c.page+8;
      return `<div class="case ${active?"active":""}"><button data-page="${c.page}" title="${h(c.title)}"><b>${pad(i+1)}</b><span>${h(c.title)}</span><small>${c.page}</small></button>
       ${active?`<div class="inside"><div class="open-case">${row(c.page,"Briefing")}<button data-act="edit" title="Edit case" aria-label="Edit case">${icon("pencil")}</button></div>
        <div class="case-art"><button data-act="cast">${icon("people")}Characters</button><button data-act="scene">${icon("landscape")}Panoramas</button></div>
        <div class="six">${c.puzzles.map((p,k)=>`<button data-page="${c.page+1+k}" class="${page===c.page+1+k?"on":""}" title="Search ${k+1} · ${p.title}" aria-label="Search ${k+1}">${k+1}</button>`).join("")}</div>
        ${row(c.page+7,"Verdict")}${row(end+2+i*6/plan.pages.solutionsPerPage,"Answers")}</div>`:""}</div>`
    }).join("")+link(end,"Solutions","key",page>=end)+(page>=end?row(end+1,"Answer index")+plan.cases.map((c,i)=>row(end+2+i*6/plan.pages.solutionsPerPage,"Case "+pad(i+1))).join(""):"");
  $("#contents").scrollTop=scroll;
  const current=$("#contents .active, #contents .here");
  if(current)current.scrollIntoView({block:"nearest"});
  const reroll=page>=7&&page<end&&(page-7)%8>=1&&(page-7)%8<=6;
  $("#regenerate").hidden=!reroll;
  $("#summary").innerHTML=`<div>${[[n,"Cases"],[plan.puzzles.length,"Searches"],[html.length,"Pages"]].map(([x,t])=>`<span><b>${x}</b>${t}</span>`).join("")}</div><p>${icon("seal")} All puzzles verified</p>`;
}
function fit(){
  if(!stage.clientWidth)return;
  const {width,height}=plan.pages.paper, count=paper.childElementCount;
  const w=width*96*count+(count-1)*4,ht=height*96;
  scale=zoom||Math.min((stage.clientWidth-36)/w,(stage.clientHeight-32)/ht,1.4);
  paper.style.transform=`scale(${scale})`;
  $("#surface").style.width=w*scale+"px";$("#surface").style.height=ht*scale+"px";
  $("#zoom").textContent=Math.round(scale*100)+"%";
}
let focusedPage=7;
function go(p){
  page=Math.max(1,Math.min(html.length,Math.round(Number(p)||1)));
  focusedPage=page;
  if(spread&&page>1&&page%2)page--;
  const hasBleed=plan.config.bleed==="full";
  if(!hasBleed)trimView=false;
  $('[data-act="trimView"]').hidden=!hasBleed;
  $('[data-act="trimView"]').setAttribute("aria-pressed",trimView);
  paper.dataset.trim=trimView;
  $("#guideNote").hidden=!guides;
  $("#guideNote").textContent=hasBleed?"Gold · trim and bleed     /     Teal · text safe area":"Gold · trim     /     Teal · text safe area";
  paper.dataset.ink=plan.config.ink;paper.dataset.guides=guides;
  paper.innerHTML=html[page-1]+(spread&&page>1?html[page]||"":"");
  $("#page").value=page;$("#page").max=html.length;$("#total").textContent="of "+html.length;
  for(const [key,val] of [["single",!spread],["spread",spread],["guides",guides]])$(`[data-act="${key}"]`).setAttribute("aria-pressed",val);
  $('[data-act="back"]').disabled=page===1;$('[data-act="next"]').disabled=page===html.length;
  fit();stage.scrollTop=0;
  outline(focusedPage);
}
function pane(key){$("main").dataset.pane=key;fit()}
$("#page").onchange=e=>go(e.target.value);
$("#page").onkeydown=e=>{if(e.key==="Enter")e.target.blur()};
new ResizeObserver(fit).observe(stage);


function show(title,body){
  modal.innerHTML=`<header><h2 id="dialog-heading">${title}</h2><button data-act="close" aria-label="Close">${icon("x")}</button></header>${body}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function libraryView(){
  show("Book library",`<div class="row"><button data-act="new" class="primary">${icon("plus")}New book</button><button data-act="import" class="secondary">${icon("upload")}Import manifest</button></div>
   <p>Saved in this browser. Export a manifest to keep a portable copy.</p>
   ${library.length?library.map(({id,manifest},i)=>`<div class="entry"><button data-open="${i}"><b>${h(manifest.config.title)}</b><small>Vol. ${manifest.config.volume} · ${settingOptions[manifest.config.setting]?.label||"Mixed settings"} · ${manifest.config.caseCount} cases · ${h(manifest.config.trim)} in</small></button><button data-copy="${i}" title="Duplicate as next volume">${icon("copy")}</button><button data-delete="${i}" title="Remove saved book">${icon("trash")}</button></div>`).join(""):"<p>No saved books yet. Use Save book to add the current volume.</p>"}`)
}
function save(){
  const id=activeId||crypto.randomUUID();
  const next=[{id,manifest:manifestFor(plan)},...library.filter(x=>x.id!==id)];
  if(write("library",next)){
    library=next;activeId=id;write("draft",{manifest:manifestFor(plan),activeId});notice("Saved to your book library.");
  }
}
function duplicate(c){
  let volume=c.volume+1;
  while(library.some(x=>x.manifest.config.volume===volume))volume++;
  if(volume>999)throw Error("No more volumes in this range.");
  activeId=null;apply(createBookPlan({...c,volume,edition:4,edits:{},variants:[]}),7);modal.close();notice("New volume created with fresh grids and the default case texts.");
}
function edit(){
  const i=Math.floor((focusedPage-7)/8), c=plan.cases[i];
  show("Edit case "+pad(i+1),`<form id="writing">
    <label>Case setting<select id="case-location">${destinations.map(d=>
      `<option value="${d.scene}" ${d.scene===c.setting?"selected":""}>${h(d.site)} · ${h(d.label)}</option>`).join("")}</select></label>
    <label>Story library<select id="stories"></select></label>
    ${input("Case title","title",42,c)}
    <label>Briefing<textarea name="story" rows="5" maxlength="280">${h(c.story)}</textarea></label>
    <p id="edit-note"></p><p role="alert"></p>
    <div class="row"><button class="secondary" type="button" data-act="resetcase">Restore story</button><button class="primary" type="submit">Apply changes</button></div></form>`);
  const form=$("#writing"), location=$("#case-location"), list=$("#stories");
  const used=story=>plan.cases.find(k=>k!==c&&k.story===story);
  let stories;
  function readStory(){
    const [title,story]=list.value===""?[c.title,c.story]:stories[Number(list.value)];
    form.elements.namedItem("title").value=title;
    form.elements.namedItem("story").value=story;
  }
  function changeLocation(){
    const id=Number(location.value),same=id===c.setting;
    stories=storyChoices(id);
    list.innerHTML=(same?'<option value="">Current briefing</option>':"")+stories.map(([title,story],n)=>{
      const other=used(story);
      return `${n===0?'<optgroup label="At this location">':n===12?'</optgroup><optgroup label="Any setting">':""}<option value="${n}">${h(title)}${other?" · case "+pad(other.number):""}</option>`;
    }).join("")+"</optgroup>";
    if(!same)list.value=String(stories.findIndex(([,story])=>!used(story)));
    $("#edit-note").textContent=same?"Choose a story or write your own. Your puzzles stay the same.":
      "Moving this case changes its six searches, rooms, roles and panorama. Names, portraits and other cases stay the same.";
    readStory();
  }
  location.onchange=changeLocation;
  list.onchange=readStory;
  changeLocation();
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form), item={...plan.config.edits[i],title:data.get("title"),story:data.get("story")};
    if(Number(location.value)!==c.setting){
      item.location=Number(location.value);
      const choices=panoramas.filter(p=>p.setting===item.location);
      item.scene=(choices.find(p=>!plan.cases.some(k=>k!==c&&k.scene===p.id))??choices[0]).id;
      item.roles=[...destinations[item.location].roles];
    }
    try{
      apply(createBookPlan({...plan.config,edits:{...plan.config.edits,[i]:item}}),c.page);
      modal.close();pane("proof")
    }catch(error){$("#writing [role=alert]").textContent=error.message}
  }
}
function artwork(kind,slot=0){
  const i=Math.floor((focusedPage-7)/8), c=plan.cases[i];
  if(!c)return;
  function save(patch){
    const edits={...plan.config.edits,[i]:{...plan.config.edits[i],...patch}};
    const next=createBookPlan({...plan.config,edits});
    apply(next,c.page);modal.close();pane("proof");
    if(kind==="cast"&&!c.showFaces)notice("Cast updated. Turn on suspect portraits in Book settings to print the drawings.");
  }
  (kind==="cast"?chooseCast:chooseScene)({modal,show,c,plan,save,slot});
}
paper.onclick=e=>{
  const art=e.target.closest("[data-art]");if(!art)return;
  focusedPage=Number(art.closest(".book-page").dataset.page);
  artwork(art.dataset.art==="portrait"?"cast":"scene",[...paper.querySelectorAll(".portrait")].indexOf(art));
};
const choices=[
 ["package","package","KDP package","ZIP with the manuscript and UK/US upload sheet"],
 ["interior","file","Interior PDF","Print manuscript with marked solutions"],
 ["sheet","list","KDP upload sheet","Metadata and UK/US paperback settings"],
 ["manifest","save","Production manifest","Portable JSON recipe for this exact book"],
 ["print","print","Browser print","Use actual size and turn off headers and footers"]
];
function exportsView(){
  const fingerprints=new Set(manifestFor(plan).fingerprints);
  const overlap=library.find(x=>x.id!==activeId&&x.manifest.fingerprints.some(f=>fingerprints.has(f)));
  show("Export book",`${overlap?`<p class="warning">Some grids also appear in “${h(overlap.manifest.config.title)}”, volume ${overlap.manifest.config.volume}. For a new book, choose another volume.</p>`:""}<p>${h(plan.config.title)} · Volume ${plan.config.volume}<br>${html.length} pages · ${plan.pages.paper.width} × ${plan.pages.paper.height} in · ${plan.config.ink==="bw"?"Black & white":"Standard colour"}</p>
    <p class="print-summary"><b>KDP · ${plan.config.bleed==="full"?"Bleed (PDF only)":"No bleed"}</b> &nbsp; ${plan.pages.trim.width} × ${plan.pages.trim.height} in trim<br>${plan.config.bleed==="full"?"Panorama edges extend 0.125 in beyond the outer trim.":"All artwork stays between the margins."} Preview guides are excluded.</p>
    ${choices.map(([key,ic,title,description])=>`<button class="choice" data-export="${key}">${icon(ic)}<span><b>${title}</b><small>${description}</small></span>${icon("right")}</button>`).join("")}
    <div id="status" role="status"></div>`);
}
function download(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
async function generate(kind){
  if(busy)return;
  const names=kdpFilenames(plan.config), status=$("#status");
  if(kind==="manifest")return download(new Blob([JSON.stringify(manifestFor(plan),null,2)],{type:"application/json"}),names.interior.replace("-interior.pdf","-manifest.json"));
  busy=true;$$("dialog button").forEach(b=>b.disabled=true);
  status.textContent="Preparing pages…";
  try{
    const {exportBookPdf,exportKdpUploadPdf,checkFit}=await import("./src/export-pdf.js?v=240");
    if(kind==="print"){
      const print=$("#print");print.className="book-pages";print.dataset.ink=plan.config.ink;
      print.innerHTML=html.join("");print.hidden=false;print.classList.add("pdf-layout");
      print.offsetHeight;await document.fonts.ready;
      for(const sheet of print.children)checkFit(sheet);
      print.classList.remove("pdf-layout");print.hidden=true;
      status.textContent="Prepared for printing.";window.print();return;
    }
    if(kind!=="sheet"&&!files.interior)files.interior=await exportBookPdf(plan,(n,total)=>status.textContent=`Preparing page ${n} of ${total}…`);
    if(kind!=="interior"&&!files.sheet)files.sheet=await exportKdpUploadPdf(plan);
    if(kind==="package"&&!files.package){
      const {zipFiles}=await import("./src/zip-files.js?v=240");
      files.package=await zipFiles(["interior","sheet"].map(key=>({name:names[key],blob:files[key]})));
    }
    download(files[kind],names[kind]);status.textContent=`Ready · ${names[kind]}`;
  }catch(error){status.textContent=error.message;console.error(error)}
  finally{busy=false;$("#print").hidden=true;$$("dialog button").forEach(b=>b.disabled=false)}
}
window.addEventListener("afterprint",()=>$("#print").replaceChildren());
modal.oncancel=e=>{if(busy)e.preventDefault()};
$("#import").onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  try{const next=bookPlanFromManifest(JSON.parse(await f.text()));activeId=null;apply(next,7);modal.close();save();pane("proof")}
  catch(err){alert("Cannot import this file. "+err.message)}
  finally{e.target.value=""}
};
function turn(d){go(page+(spread&&page!==1?2:1)*d)}
const actions={
  close:()=>modal.close(),library:libraryView,save,export:exportsView,import:()=>$("#import").click(),
  new:()=>{activeId=null;apply(createBookPlan(),7);modal.close();pane("settings")},
  regenerate:()=>{
    const variants=[...plan.config.variants],i=Math.floor((focusedPage-7)/8)*6+(focusedPage-7)%8-1;
    variants[i]++;apply(createBookPlan({...plan.config,variants}));notice("New grid generated. The evidence and verdict are unchanged.");
  },
  upgrade:()=>{
    const next=createBookPlan({...plan.config,edition:4,portraits:"show",sceneStyle:"all",company:"ensemble"});
    const original=manifestFor(plan);
    const same=library.some(x=>x.id===activeId&&JSON.stringify(manifestFor(bookPlanFromManifest(x.manifest)))===JSON.stringify(original));
    if(!same&&!write("library",[{id:crypto.randomUUID(),manifest:original},...library]))return;
    library=read("library",library);
    activeId=null;apply(next,7);pane("proof");notice("Original kept in the library. You’re editing the new copy.");
  },
  cast:()=>artwork("cast"),scene:()=>artwork("scene"),
  duplicate:()=>duplicate(plan.config),edit,resetcase:()=>{
    const i=Math.floor((focusedPage-7)/8),edits={...plan.config.edits};
    if(edits[i])edits[i]={...edits[i],title:"",story:""};
    apply(createBookPlan({...plan.config,edits}));modal.close()
  },
  next:()=>turn(1),back:()=>turn(-1),fit:()=>{zoom=0;fit()},
  plus:()=>{zoom=Math.min(2.5,scale+.1);fit()},minus:()=>{zoom=Math.max(.2,scale-.1);fit()},
  single:()=>{spread=false;zoom=0;go(focusedPage)},spread:()=>{spread=true;zoom=0;go(focusedPage)},
  trimView:()=>{trimView=!trimView;guides=false;go(focusedPage)},
  guides:()=>{guides=!guides;trimView=false;go(focusedPage)},
  fewer:()=>apply(createBookPlan({...plan.config,caseCount:plan.cases.length-1})),
  more:()=>apply(createBookPlan({...plan.config,caseCount:plan.cases.length+1}))
};
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b||busy)return;
  const d=b.dataset;
  try{
    if(d.page){pane("proof");go(d.page)}
    if(d.act){if(actions[d.act])actions[d.act]();else pane(d.act)}
    if(d.export)generate(d.export);
    if(d.open){const x=library[d.open], next=bookPlanFromManifest(x.manifest);activeId=x.id;apply(next,7);modal.close();pane("proof")}
    if(d.copy)duplicate(library[d.copy].manifest.config);
    if(d.delete&&confirm("Remove this saved book from the library?")){
      const next=library.filter((_,i)=>i!==Number(d.delete));
      if(write("library",next)){if(activeId===library[d.delete].id)activeId=null;library=next;libraryView()}
    }
  }catch(err){alert(err.message)}
});
document.addEventListener("keydown",e=>{
  if(modal.open||e.target.matches("input,select,textarea"))return;
  if(e.key==="ArrowRight")turn(1);
  if(e.key==="ArrowLeft")turn(-1);
});
const draft=read("draft",null);
try{
  activeId=draft?.activeId||null;
  apply(draft?bookPlanFromManifest(draft.manifest):createBookPlan());
}catch{activeId=null;apply(createBookPlan());notice("Could not restore the draft. Open a saved book or import its manifest.")}

