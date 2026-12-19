import {composition,characters,profiles,panoramas,cropMarkup} from "./artwork.js?v=240";
import {escapeHtml as h,pad} from "./book-interior.js?v=240";
import {settings} from "./cases.js?v=240";

const portrait=id=>cropMarkup("portrait",id,true);
const footer=(label,reset)=>`<footer><button type="button" class="secondary" id="restore">${reset}</button>
  <button type="button" class="primary" id="commit">${label}</button></footer>`;

// Editors own a local draft until Apply. Never mutate the active book or its saved copy.
export function chooseScene({modal,show,c,plan,save}){
  let selected=plan.config.edits[c.number-1]?.scene??null;
  const themes=Object.values(settings);
  const order=[c.setting,...themes.map(t=>t.scene).filter(i=>i!==c.setting)];
  const used=new Map(plan.cases.filter(k=>k.number!==c.number).map(k=>[k.scene,k.number]));
  const current=selected??c.scene;
  show("Panoramas",`<p class="context">Case ${pad(c.number)} &nbsp; / &nbsp; ${h(c.title)}</p>
    <div class="art-filter scene-filter"><select aria-label="Filter panoramas by setting" id="scene-setting">
      <option value="">All settings</option>${order.map(i=>`<option value="${i}">${h(themes[i].label)}</option>`).join("")}
    </select><label><input type="checkbox" id="unused"> Unused only</label><span id="scene-count"></span></div>
    <div class="scene-list">${order.map(i=>`<section><h3>${themes[i].label}${i===c.setting?" · this case":""}</h3>
    <div>${panoramas.filter(p=>p.setting===i).map(({id,title})=>{
      const other=used.get(id);
      return `<button type="button" data-scene="${id}" aria-pressed="${current===id}">${cropMarkup("scene",id,true)}<span>${h(title)}</span><small>${composition(plan.pages,id).ppi} PPI${other?" · case "+pad(other):""}</small></button>`;
    }).join("")}</div></section>`).join("")}</div>
    ${footer("Use panorama","Use book setting")}`);
  const list=modal.querySelector(".scene-list"), location=modal.querySelector("#scene-setting");
  function mark(){
    const filter=modal.querySelector("#unused").checked;
    for(const button of list.querySelectorAll("button")){
      const id=Number(button.dataset.scene);
      button.setAttribute("aria-pressed",id===(selected??c.scene));
      button.hidden=(filter&&used.has(id))||(location.value!==""&&Number(location.value)!==panoramas[id].setting);
    }
    for(const section of list.children)section.hidden=!section.querySelector("button:not([hidden])");
    const count=list.querySelectorAll("button:not([hidden])").length;
    modal.querySelector("#scene-count").textContent=count?`${count} of ${panoramas.length} shown`:"No unused views here";
  }
  mark();
  modal.querySelector("#unused").onchange=location.onchange=()=>{mark();list.scrollTop=0};
  list.onclick=e=>{
    const b=e.target.closest("button");if(!b)return;
    selected=Number(b.dataset.scene);mark();
  };
  modal.querySelector("#commit").onclick=()=>save({scene:selected});
  modal.querySelector("#restore").onclick=()=>save({scene:null});
}
export function chooseCast({modal,show,c,plan,save,slot=0}){
  const people=c.groups[0].map(({name,role},k)=>({name,role,id:c.faces[k]}));
  const $=q=>modal.querySelector(q);
  show("Characters",`<p class="context">Case ${pad(c.number)} &nbsp; / &nbsp; ${h(c.title)}</p>
    <div class="lineup" aria-label="Current suspects"></div>
    <form id="profile"><label>Name<input name="name" maxlength="22" required></label>
    <label>Role<input name="role" maxlength="22" required></label>
    <button class="secondary" type="button" id="recast">Recast all four</button></form>
    <div class="browse"><select aria-label="Character collection"><option value="new">New characters (${profiles.length})</option><option value="original">Original cast (${characters.length})</option><option value="art">Portrait only (${characters.length})</option></select>
    <input type="search" placeholder="Find a name or role" aria-label="Find a name or role"></div>
    <div class="art-filter"><label><input type="checkbox" id="unused"> Unused only</label><span id="face-count"></span></div>
    <div class="portraits"></div><div role="alert"></div>
    ${footer("Apply cast","Restore cast")}`);
  const field=$("#profile").elements, gallery=$(".portraits"), lineup=$(".lineup");
  const source=$(".browse select"),filter=$(".browse input");
  const usedFaces=new Map();
  for(const k of plan.cases)if(k.number!==c.number)for(const face of k.faces)usedFaces.set(face,k.number);
  const warn=message=>$("[role=alert]").textContent=message;
  const options=()=>source.value==="new"?profiles:characters;
  function mark(){
    const person=people[slot];
    for(const b of gallery.querySelectorAll("button")){
      const id=Number(b.dataset.face);
      b.disabled=people.some((p,k)=>k!==slot&&p.id===id);
      b.setAttribute("aria-pressed",person.id===id&&(source.value==="art"||person.name===options()[id].name));
    }
  }
  function render(){
    const query=filter.value.trim().toLowerCase();
    const matches=options().filter(p=>(!$("#unused").checked||!usedFaces.has(p.id))&&[p.name,p.role].join(" ").toLowerCase().includes(query));
    $("#face-count").textContent=`${matches.length} shown · ${characters.length-usedFaces.size} unused in other cases`;
    gallery.innerHTML=matches.map(({id,name,role})=>{
      const label=source.value==="art"?"Portrait "+pad(id+1):h(name);
      const used=usedFaces.get(id);
      return `<button data-face="${id}" title="${used?"Also in case "+pad(used):"Unused in other cases"}">${portrait(id)}
        <span>${label}</span>${role?`<small>${role}</small>`:""}</button>`;
    }).join("")||"<p>No matches in this collection.</p>";
    gallery.scrollTop=0;mark();
  }
  function line(){
    lineup.innerHTML=people.map(({id,name,role},k)=>`<button data-slot="${k}" aria-pressed="${k===slot}">${portrait(id)}<span>${h(name)||"Name needed"}<small>${h(role)}</small></span></button>`).join("");
    warn("");mark();
  }
  function select(k){
    slot=k;field.name.value=people[k].name;field.role.value=people[k].role;
    line();
  }
  lineup.onclick=e=>{const b=e.target.closest("button");if(b){select(Number(b.dataset.slot));lineup.children[slot].focus()}};
  $("#profile").oninput=e=>{people[slot][e.target.name]=e.target.value;line()};
  $("#profile").onsubmit=e=>e.preventDefault();
  filter.oninput=render;
  $("#unused").onchange=render;
  source.onchange=()=>{
    filter.value="";filter.hidden=source.value==="art";
    $("#recast").textContent=source.value==="art"?"Shuffle portraits":"Recast all four";
    filter.placeholder=source.value==="original"?"Find a name":"Find a name or role";
    render();
  };
  gallery.onclick=e=>{
    const b=e.target.closest("button");if(!b||b.disabled)return;
    const {id,name,role}=options()[Number(b.dataset.face)];
    people[slot].id=id;
    if(source.value!=="art")people[slot].name=name;
    if(source.value!=="art")people[slot].role=role||Object.values(settings)[c.setting].roles[slot];
    select(slot);
  };
  $("#recast").onclick=()=>{
    const pool=options().filter(p=>!people.some(s=>s.id===p.id)&&!usedFaces.has(p.id));
    for(const [i,person] of people.entries()){
      const [choice]=pool.splice(Math.floor(Math.random()*pool.length),1);
      person.id=choice.id;
      if(source.value!=="art")person.name=choice.name;
      if(source.value!=="art")person.role=choice.role||Object.values(settings)[c.setting].roles[i];
    }
    select(0);
  };
  $("#commit").onclick=()=>{
    const missing=people.findIndex(p=>!p.name.trim()||!p.role.trim());
    if(missing>=0){select(missing);return warn("Each suspect needs a name and a role.")}
    try{save({faces:people.map(p=>p.id),cast:people.map(p=>p.name),roles:people.map(p=>p.role)})}
    catch(e){warn(e.message)}
  };
  $("#restore").onclick=()=>save({cast:[],roles:[],faces:[]});
  select(slot);render();
}
