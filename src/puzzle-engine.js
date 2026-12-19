export const DIFFICULTIES = {
  easy: { label: "Easy", description: "10 × 10, across and down." },
  medium: { label: "Medium", description: "12 × 12, including diagonals." },
  hard: { label: "Hard", description: "14 × 14, all eight directions." },
  mixed: { label: "Mixed", description: "Easy, Medium and Hard puzzles are interleaved." },
  ascending: { label: "Ascending", description: "The book progresses through your selected levels." }
};

export const DIFFICULTY_LEVELS = ["easy", "medium", "hard"];

const maxPages = (bw, color = 600) => ({ bw, color });
export const TRIM_SIZES = {
  "5x8": { label: "5 x 8 in", width: 5, height: 8, group: "Regular", layout: "compact", maxPages: maxPages(828) },
  "5.06x7.81": { label: "5.06 x 7.81 in", width: 5.06, height: 7.81, group: "Regular", layout: "compact", maxPages: maxPages(828) },
  "5.25x8": { label: "5.25 x 8 in", width: 5.25, height: 8, group: "Regular", layout: "compact", maxPages: maxPages(828) },
  "5.5x8.5": { label: "5.5 x 8.5 in", width: 5.5, height: 8.5, group: "Regular", layout: "compact", maxPages: maxPages(828) },
  "6x9": { label: "6 x 9 in", width: 6, height: 9, group: "Regular", layout: "portrait", maxPages: maxPages(828), recommended: true },
  "6.14x9.21": { label: "6.14 x 9.21 in", width: 6.14, height: 9.21, group: "Large", layout: "portrait", maxPages: maxPages(828) },
  "6.69x9.61": { label: "6.69 x 9.61 in", width: 6.69, height: 9.61, group: "Large", layout: "portrait", maxPages: maxPages(828) },
  "7x10": { label: "7 x 10 in", width: 7, height: 10, group: "Large", layout: "portrait", maxPages: maxPages(828), recommended: true },
  "7.44x9.69": { label: "7.44 x 9.69 in", width: 7.44, height: 9.69, group: "Large", layout: "medium", maxPages: maxPages(828) },
  "7.5x9.25": { label: "7.5 x 9.25 in", width: 7.5, height: 9.25, group: "Large", layout: "medium", maxPages: maxPages(828) },
  "8x10": { label: "8 x 10 in", width: 8, height: 10, group: "Large", layout: "portrait", maxPages: maxPages(828), recommended: true },
  "8.25x6": { label: "8.25 x 6 in (landscape)", width: 8.25, height: 6, group: "Large", layout: "landscape", maxPages: maxPages(800) },
  "8.25x8.25": { label: "8.25 x 8.25 in (square)", width: 8.25, height: 8.25, group: "Large", layout: "square", maxPages: maxPages(800) },
  "8.5x8.5": { label: "8.5 x 8.5 in (square)", width: 8.5, height: 8.5, group: "Large", layout: "square", maxPages: maxPages(590) },
  "8.5x11": { label: "8.5 x 11 in", width: 8.5, height: 11, group: "Large", layout: "portrait", maxPages: maxPages(590), recommended: true },
  "8.27x11.69": { label: "8.27 x 11.69 in (A4)", width: 8.27, height: 11.69, group: "Large", layout: "portrait", maxPages: maxPages(780, 0) }
};

export const BRAND_STYLES = {
  berry: { label: "Berry press", ink: "#1c2434", accent: "#d94767", paper: "#fffdf8", swatch: "#d94767" },
  teal: { label: "Teal workshop", ink: "#17314b", accent: "#008d91", paper: "#fffdf8", swatch: "#008d91" },
  cobalt: { label: "Cobalt logic", ink: "#152b52", accent: "#245fd1", paper: "#ffffff", swatch: "#245fd1" },
  mono: { label: "Ink only", ink: "#111111", accent: "#111111", paper: "#ffffff", swatch: "#222222" }
};

export const STYLE_PACKS = {
  editorial: { label: "Editorial", heading: "'Source Serif 4', Georgia, serif", body: "'Atkinson Hyperlegible Next', Arial, sans-serif" },
  modern: { label: "Modern", heading: "'Atkinson Hyperlegible Next', Arial, sans-serif", body: "'Source Serif 4', Georgia, serif" },
  classic: { label: "Classic book", heading: "'Source Serif 4', Georgia, serif", body: "'Source Serif 4', Georgia, serif" },
  easyRead: { label: "Easy read", heading: "'Atkinson Hyperlegible Next', Arial, sans-serif", body: "'Atkinson Hyperlegible Next', Arial, sans-serif" }
};

export function hashString(value) {
  let hash = 2166136261;
  for (const character of String(value)) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createRng(seed) {
  let value = hashString(seed) || 1;
  return () => {
    value += 0x6d2b79f5;
    let result = value;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(values, rng) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, Number(value) || minimum));
}

export function slugify(value) {
  return String(value || "book")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "book";
}

export function typographyFor(config) {
  return STYLE_PACKS[config.stylePack] || STYLE_PACKS.editorial;
}

export function bookKeyFor(config) {
  return `${slugify(config.series)}-v${config.volume}`;
}

function gutterMinimum(pageCount) {
  if (pageCount <= 150) return 0.375;
  if (pageCount <= 300) return 0.5;
  if (pageCount <= 500) return 0.625;
  if (pageCount <= 700) return 0.75;
  return 0.875;
}

export function pagePlanFor(input = {}) {
  const config = normalizeBookConfig(input);
  const trim = TRIM_SIZES[config.trim];
  const hasBleed = config.bleed === "full";
  const frontMatterPages = 6;
  const puzzlePages = config.caseCount * 8;
  const solutionsPerPage = trim.width < 6.1 || trim.height < 8 ? 2 : 3;
  const solutionPages = config.caseCount * (6 / solutionsPerPage);
  const solutionDividerPages = 2;
  const rawPageCount = frontMatterPages + puzzlePages + solutionDividerPages + solutionPages;
  const sectionSpacerPages = 0;
  const minimumPages = config.ink === "color" ? 72 : 24;
  let pageCount = Math.max(rawPageCount, minimumPages);
  if (pageCount % 2) pageCount += 1;
  const paddingPages = pageCount - rawPageCount;
  const minimumGutter = gutterMinimum(pageCount);
  const bleed = hasBleed
    ? { top: 0.125, bottom: 0.125, outside: 0.125, contentPolicy: "extended" }
    : { top: 0, bottom: 0, outside: 0, contentPolicy: "none" };
  const safeFromTrim = {
    inside: Math.max(minimumGutter + 0.15, 0.7),
    outside: trim.layout === "compact" ? 0.55 : 0.625,
    top: trim.layout === "landscape" ? 0.48 : 0.6,
    bottom: trim.layout === "landscape" ? 0.53 : 0.65
  };
  return {
    pageCount,
    frontMatterPages,
    puzzlePages,
    sectionSpacerPages,
    solutionDividerPages,
    solutionPages,
    solutionsPerPage,
    paddingPages,
    minimumPages,
    maxPages: trim.maxPages[config.ink],
    trim,
    bleed,
    paper: {
      width: Number((trim.width + bleed.outside).toFixed(3)),
      height: Number((trim.height + bleed.top + bleed.bottom).toFixed(3))
    },
    margins: {
      inside: safeFromTrim.inside,
      outside: safeFromTrim.outside + bleed.outside,
      top: safeFromTrim.top + bleed.top,
      bottom: safeFromTrim.bottom + bleed.bottom,
      minimumGutter,
      minimumOutside: hasBleed ? 0.375 : 0.25
    },
    // The original ends at the cut. Only the extra outside strip is expendable.
    // The optional binding inset is white paper, never a second copy of the art.
    panorama: hasBleed
      ? { inside: config.binding==="edge"?0:minimumGutter, outside: bleed.outside }
      : { inside: safeFromTrim.inside, outside: safeFromTrim.outside },
    safeFromTrim
  };
}


import { generatePuzzle, validatePuzzle, normalizeWords } from "./search-engine.js?v=240";
import { settings, destinations, settingOptions, extras, names, evidence, general, traits, weapons, accounts } from "./cases.js?v=240";

import {characters,profiles,panoramas,defaultScene,sceneStyles} from "./artwork.js?v=240";
import {additionalOpenings} from "./second-collection.js?v=240";
import {newStories,extraLocal} from "./new-settings.js?v=240";
import {openings} from "./openings.js?v=240";

export const DEFAULT_BOOK_CONFIG = {
  title:"The Blackthorn Files", author:"Zaney", series:"Zaney Murder Mysteries", imprint:"Zaney Press",
  subtitle:"", subtitleMode:"auto", volume:1, year:new Date().getFullYear(), caseCount:12,
  setting:"mixed", difficulty:"ascending", ascendingLevels:["easy","medium","hard"],
  brand:"teal", stylePack:"editorial", trim:"7x10", bleed:"full", binding:"safe", ink:"bw", sceneStyle:"all", portraits:"show", company:"ensemble", edition:4, edits:{}
};
const clean=(t,n)=>String(t??"").trim().replace(/\s+/g," ").slice(0,n);
export function normalizeBookConfig(input={}) {
  const d=DEFAULT_BOOK_CONFIG, c={...d,...input}, out={...d};
  for(const [key,n] of Object.entries({title:92,author:50,imprint:60,series:64})) out[key]=clean(c[key],n)||d[key];
  for(const [key,values] of Object.entries({trim:TRIM_SIZES,setting:settingOptions,difficulty:DIFFICULTIES,brand:BRAND_STYLES,stylePack:STYLE_PACKS}))
    if(typeof c[key]==="string" && Object.hasOwn(values,c[key])) out[key]=c[key];
  out.ink=c.ink==="color"?"color":"bw";
  out.bleed=c.bleed==="full"?"full":"none";
  out.binding=c.binding==="edge"?"edge":"safe";
  out.year=Math.round(clamp(c.year,1900,2200));
  out.volume=Math.round(clamp(c.volume,1,999));
  out.caseCount=Math.round(clamp(c.caseCount,out.ink==="color"?7:2,12));
  out.ascendingLevels=DIFFICULTY_LEVELS.filter(x=>Array.isArray(c.ascendingLevels)&&c.ascendingLevels.includes(x));
  if(!out.ascendingLevels.length)out.ascendingLevels=[...DIFFICULTY_LEVELS];
  out.subtitleMode=c.subtitleMode==="manual"?"manual":"auto";
  out.subtitle=out.subtitleMode==="auto"?`${out.caseCount} Murder Mysteries in ${out.caseCount*6} Word Searches`:clean(c.subtitle,104);
  out.variants=Array.from({length:72},(_,i)=>Math.floor(clamp(c.variants?.[i],0,99999)));
  out.edition=[1,2,3,4].includes(c.edition)?c.edition:d.edition;
  if(settings[out.setting]?.scene>=4||["discover","heritage"].includes(out.setting))out.edition=4;
  out.company=["original","new","auto","ensemble"].includes(c.company)?c.company:d.company;
  out.sceneStyle=typeof c.sceneStyle==="string"&&Object.hasOwn(sceneStyles,c.sceneStyle)?c.sceneStyle:d.sceneStyle;
  out.portraits=c.portraits==="hide"?"hide":"show";
  out.edits={};
  const artId=(id,library)=>{
    if(id==null)return null;
    if(!Number.isInteger(id)||!library[id])throw Error("Unknown illustration. Choose one from the studio.");
    return id;
  };
  for(let i=0;i<12;i++){
    const edit=c.edits?.[i];
    if(edit?.location!=null&&(!Number.isInteger(edit.location)||!destinations[edit.location]))
      throw Error("Unknown case setting.");
    if(edit) out.edits[i]={location:edit.location??null,title:clean(edit.title,42),story:clean(edit.story,280),scene:artId(edit.scene,panoramas),
      cast:Array.from({length:4},(_,j)=>clean(edit.cast?.[j],22)),
      roles:Array.from({length:4},(_,j)=>clean(edit.roles?.[j],22)),
      faces:Array.from({length:4},(_,j)=>artId(edit.faces?.[j],characters))};
  }
  return out;
}
const allDirs=[[-1,0],[-1,1],[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1]];
const levels={
 easy:{size:10,count:9,directions:[[0,1],[1,0]]},
 medium:{size:12,count:12,directions:[[0,1],[1,0],[1,1],[-1,1]]},
 hard:{size:14,count:15,directions:allDirs}
};
export function occurrences(grid,word){
  let total=0;
  for(let r=0;r<grid.length;r++) for(let c=0;c<grid.length;c++) if(grid[r][c]===word[0]){
    next: for(const [dr,dc] of allDirs){
      for(let k=1;k<word.length;k++) if(grid[r+dr*k]?.[c+dc*k]!==word[k])continue next;
      total++;
    }
  }
  return total;
}
export function readCode(p) {
  return p.keys.map(i=>{
    const {row,col}=p.words[i].path[0];
    return p.grid[row+1][col];
  }).join("");
}
function makeSearch(seed,theme,task,code,difficulty){
  const {size,count,directions}=levels[difficulty], rng=createRng(seed);
  const pool=s=>shuffle(normalizeWords(s.split(" "),Math.min(9,size-1)),rng);
  for(let trial=0;trial<96;trial++){
    const list=[];
    const scene=pool(theme.words), subject=pool(evidence[task][2]),common=pool(general);
    for(const w of [...scene.slice(0,Math.floor(count/3)),...subject.slice(0,Math.floor(count/3)),...common,...scene,...subject]){
      if(!list.some(x=>x.includes(w)||w.includes(x)) && w!==code && w!==[...w].reverse().join(""))list.push(w);
      if(list.length===count) break;
    }
    let puzzle;
    try { puzzle=generatePuzzle({seed:seed+"-"+trial,theme:"ocean",custom:{size,words:list.sort(),bonus:""},reserve:trial>=80?code.length:0,directions}); }
    catch (error) {
      if(error.message.startsWith("Could not generate finishable puzzle"))continue;
      throw error;
    }
    const {words,grid}=puzzle;
    const used=new Set(words.flatMap(w=>w.path.map(p=>p.row*size+p.col)));
    const keys=[];
    for(const i of shuffle(words.map((_,i)=>i),rng)){
      const {row,col}=words[i].path[0], ix=(row+1)*size+col;
      if(row+1===size||used.has(ix))continue;
      used.add(ix);
      grid[row+1][col]=code[keys.length];
      keys.push(i);
      if(keys.length===code.length)break;
    }
    if(keys.length!==code.length||!validatePuzzle(puzzle)||words.some(w=>occurrences(grid,w.word)!==1))continue;
    return {size,words,grid,keys,code,difficulty,task,title:evidence[task][0],hint:evidence[task][1],signature:grid.flat().join("")};
  }
  throw new Error("Unable to place unambiguous evidence in "+seed);
}
export function deduce(groups,codes){
  return groups.map((group,g)=>group.filter(item=>item.attrs.every((a,i)=>!codes[g*2+i]||a===codes[g*2+i])));
}
const dedicatedStories=[
  ...extraLocal.map((extra,i)=>[...extra,...openings[i],...additionalOpenings[i]]),
  ...newStories
];
export function storyChoices(setting){
  return [...dedicatedStories[setting],...openings[4]];
}

// Editions 1–3 use their original four-stop order, story banks and portrait IDs.
// Keep the legacy moduli independent of future library additions.
function legacyCase(config,i){
  const {setting,volume,edition}=config;
  const mixed=setting==="mixed",index=mixed?Math.floor(i/4):i;
  const theme=mixed?destinations[(i+volume-1)%4]:settings[setting];
  const local=edition===1?theme.stories:openings[theme.scene];
  const other=edition===1?extras:openings[4];
  const bank=mixed?[...local,other[i%4],other[4+i%4]]:[...local,...other];
  let offset=index+(mixed?3:1)*(volume-1);
  if(edition===3){
    bank.push(...additionalOpenings[theme.scene]);
    if(!mixed)offset=index+12*(volume-1);
  }
  return {theme,index,opening:bank[offset%bank.length],castGroup:(12+i+(volume-1)*12)%20};
}

const tours={
  mixed:[4,5,6,7,0,1,2,3],
  discover:[4,5,6,7],
  heritage:[0,1,2,3]
};
function expandedCase({setting,volume},i){
  // Reserve a complete volume's slots even if the book is shortened later.
  const position=(volume-1)*12+i;
  const tour=tours[setting];
  const theme=tour?destinations[tour[position%tour.length]]:settings[setting];
  const index=tour?Math.floor(position/tour.length):position;
  const bank=tour?dedicatedStories[theme.scene]:storyChoices(theme.scene);
  const opening=bank[index%bank.length];
  const castGroup=(20+position)%(characters.length/4);
  return {theme,index,opening,castGroup};
}
function caseFor(config,i){
  const {volume,setting,caseCount,difficulty,ascendingLevels}=config;
  const seed=`zaney-mystery-v1/${volume}/${setting}/${i}`, rng=createRng(seed);
  const original=config.edition===4?expandedCase(config,i):legacyCase(config,i);
  const {index,castGroup}=original;
  const edit=config.edits[i];
  const theme=destinations[edit?.location]??original.theme;
  const moved=theme!==original.theme;
  const [title,story]=moved?dedicatedStories[theme.scene][index%12]:original.opening;
  const fullCast=config.company==="ensemble"||(config.edition===4&&config.company!=="auto");
  const first=4*(fullCast?castGroup:(i+volume-1)%names.length);
  const faces=Array.from({length:4},(_,j)=>edit?.faces?.[j]??first+j);
  if(new Set(faces).size!==4)throw Error("Choose a different portrait for each suspect.");
  const alternate=config.company==="new"||(["auto","ensemble"].includes(config.company)&&volume%2===0);
  const roster=alternate?profiles:characters;
  const settingRoles=moved||(config.edition===4&&config.company==="ensemble");
  const cast=faces.map((id,j)=>edit?.cast?.[j]||roster[id].name);
  if(new Set(cast.map(n=>n.toLowerCase())).size<4)throw new Error("Give each suspect a different name.");
  const options=traits.map(t=>shuffle(t,rng).slice(0,2));
  const groups=[cast,theme.rooms,shuffle(weapons,rng).slice(0,4)].map((items,g)=>{
    const pairs=shuffle([0,1,2,3],rng);
    return items.map((name,j)=>({name,role:g===0?(edit?.roles?.[j]||(settingRoles?theme.roles[j]:roster[faces[j]].role||theme.roles[j])):"",attrs:[options[2*g][pairs[j]%2],options[2*g+1][Math.floor(pairs[j]/2)]]}));
  });
  const truth=groups.map(group=>group[Math.floor(rng()*4)]);
  const puzzles=truth.flatMap(x=>x.attrs).map((code,t)=>{
    const num=i*6+t;
    const level=difficulty==="ascending"?ascendingLevels[Math.floor(num*ascendingLevels.length/(caseCount*6))]:difficulty==="mixed"?DIFFICULTY_LEVELS[num%3]:difficulty;
    const variant=config.variants[num];
    const p=makeSearch(seed+"/"+t+(variant?"/revision-"+variant:""),theme,t,code,level);
    const version=(i*(t%2?3:1)+Math.floor(i/4)*t+volume-1)%4;
    if(version)[p.title,p.hint]=accounts[version-1][t];
    return p;
  });
  const solution=deduce(groups,puzzles.map(readCode));
  if(solution.some((items,g)=>items.length!==1||items[0]!==truth[g]))throw new Error("Ambiguous verdict");
  return {number:i+1,page:7+i*8,site:theme.site,setting:theme.scene,faces,showFaces:config.portraits==="show",
    scene:edit?.scene??defaultScene(theme.scene,index,volume,config.sceneStyle,moved?4:config.edition),title:edit?.title||title,story:edit?.story||story,groups,truth,puzzles};
}
export function createBookPlan(input={}){
  const config=normalizeBookConfig(input),pages=pagePlanFor(config);
  if(!pages.maxPages||pages.pageCount>pages.maxPages)throw new Error("Select a supported trim for this ink.");
  const cases=Array.from({length:config.caseCount},(_,i)=>caseFor(config,i));
  const puzzles=cases.flatMap(c=>c.puzzles);
  if(new Set(puzzles.map(p=>p.signature)).size!==puzzles.length)throw new Error("Duplicate word search.");
  return {cases,puzzles,config,pages,typography:typographyFor(config),bookKey:bookKeyFor(config)};
}
function manifest(plan,version){
  const {config,cases,puzzles}=plan;
  return {studio:"zaney-mystery-search",version,config,
    fingerprints:puzzles.map(p=>hashString(JSON.stringify([p.signature,p.keys,p.words.map(w=>w.word)]))),
    cases:cases.map(c=>hashString(JSON.stringify([c.title,c.story,c.site,c.groups,c.truth,...(version===1?[]:[c.scene,c.faces,c.showFaces])])))};
}
export const manifestFor=plan=>manifest(plan,2);
export function bookPlanFromManifest(m){
  if(m?.studio!=="zaney-mystery-search"||![1,2].includes(m.version))throw new Error("Choose a Zaney mystery studio manifest.");
  const input=m.version===1?{...m.config,edition:1,company:"original",sceneStyle:"classic",portraits:"hide"}:{edition:2,company:"auto",sceneStyle:"varied",...m.config};
  const plan=createBookPlan(input), rebuilt=manifest(plan,m.version);
  for(const field of ["fingerprints","cases"]) if(JSON.stringify(m[field])!==JSON.stringify(rebuilt[field]))throw new Error("The manifest does not match the regenerated book.");
  return plan;
}

