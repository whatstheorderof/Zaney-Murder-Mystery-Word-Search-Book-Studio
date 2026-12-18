import { BRAND_STYLES, DIFFICULTIES } from "./puzzle-engine.js?v=220";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function printPageStyle(plan) {
  const { width, height } = plan.pages.paper;
  return `@page { size: ${width}in ${height}in; margin: 0; }`;
}

export function pageTrimInsets(pages, pageNumber) {
  const { top, bottom, outside } = pages.bleed;
  const odd = pageNumber % 2 === 1;
  return { top, right: odd ? outside : 0, bottom, left: odd ? 0 : outside };
}

export function sheet(plan, pageNumber, content, showNumber = true) {
  const { paper, trim, margins, bleed, panorama } = plan.pages;
  const { ink, accent } = BRAND_STYLES[plan.config.brand];
  const parity = pageNumber % 2 ? "odd" : "even";
  const trimInsets = pageTrimInsets(plan.pages, pageNumber);
  const folio = showNumber ? `<span class="page-folio">${pageNumber}</span>` : "";
  const sizing = `--art-inside:${panorama.inside}in;--art-outside:${panorama.outside}in;--paper-width:${paper.width}in;--paper-height:${paper.height}in;--inside:${margins.inside}in;--outside:${margins.outside}in;--page-top:${margins.top}in;--page-bottom:${margins.bottom}in;--folio-bottom:${0.37 + bleed.bottom}in;--trim-inset:${trimInsets.top}in ${trimInsets.right}in ${trimInsets.bottom}in ${trimInsets.left}in`;
  const styling = `--brand-ink:${ink};--brand-accent:${accent};--heading-font:${plan.typography.heading};--body-font:${plan.typography.body}`;
  return `<article class="book-page ${parity} layout-${trim.layout}" data-bleed="${bleed.contentPolicy}" data-page="${pageNumber}" style="${sizing};${styling}">
    <div class="page-content">${content}</div>${folio}
    <div class="page-guides" aria-hidden="true"><div class="trim-guide"></div><div class="safe-guide"></div></div>
  </article>`;
}

function titlePage(plan, number) {
  const { title, subtitle, author, series, volume, imprint } = plan.config;
  const subtitleLine = subtitle ? `<p class="book-subtitle">${escapeHtml(subtitle)}</p>` : "";
  return sheet(plan, number, `<div class="title-page">
    <div class="title-block">
      <p class="book-kicker">${escapeHtml(series)} · Volume ${volume}</p>
      <h1>${escapeHtml(title)}</h1>
      ${subtitleLine}
      <hr class="book-rule"><p class="book-author">${escapeHtml(author)}</p>
    </div>
    <p class="book-imprint">${escapeHtml(imprint)}</p>
  </div>`, false);
}

function copyrightPage(plan, number) {
  const { title, author, imprint } = plan.config;
  return sheet(plan, number, `<div class="legal-page">
    <div class="legal-copy">
      <h2>${escapeHtml(title)}</h2>
      <p>Copyright © ${plan.config.year} ${escapeHtml(author)}.<br>All rights reserved.</p>
      <p>No part of this publication may be reproduced without written permission, except for brief quotations in reviews.</p>
      <p>Published by ${escapeHtml(imprint)}.</p>
    </div>
  </div>`, false);
}


const h=escapeHtml;
export const pad=n=>String(n).padStart(2,"0");
import {cropMarkup,panoramaMarkup} from "./artwork.js?v=220";
const header=(l,r)=>`<div class="run"><b>${l}</b><span>${r}</span></div>`;
const heading=t=>`<div class="ornament"><i></i><b>${t}</b><i></i></div>`;
const nextPage=(plan,i)=>9+8*plan.cases.length+i*(6/plan.pages.solutionsPerPage);
function brief(c,classic,pages){
  return `<div class="brief">
    <div class="case-head">${heading(classic?"C A S E   "+pad(c.number):"CASE "+pad(c.number)+"   /   "+h(c.site.toUpperCase()))}<h2>${h(c.title)}</h2></div>
    ${panoramaMarkup(pages,c.scene)}
    <p class="prose">${h(c.story)}</p>
    ${heading("THE SUSPECTS")}
    <div class="cast ${c.showFaces?"illustrated":""}">${c.groups[0].map((s,j)=>`<div>${c.showFaces?cropMarkup("portrait",c.faces[j]):""}<div><b>${h(s.name)}</b><span>${h(s.role)}</span></div></div>`).join("")}</div>
    ${classic?`<div class="mission"><b>Your assignment</b><p>Search six grids for evidence. Use the record on page ${c.page+7} to identify the killer, the scene and the weapon.</p></div>`:`<p class="charge">Record the killer, room and weapon on page ${c.page+7}.</p>`}
  </div>`;
}
function grid(p,solved=false){
  const path=new Set(), keys=new Set();
  if(solved){
    for(const w of p.words)for(const {row,col} of w.path)path.add(row*p.size+col);
    for(const i of p.keys){const {row,col}=p.words[i].path[0];keys.add((row+1)*p.size+col)}
  }
  return `<div class="gridbox"><div class="letters" style="--n:${p.size}">${p.grid.flat().map((letter,i)=>`<span class="${keys.has(i)?"extract":path.has(i)?"found":""}">${letter.toUpperCase()}</span>`).join("")}</div></div>`;
}
function search(c,p){
  const directions={easy:"Right and down",medium:"Right, down and diagonally right",hard:"All eight directions"};
  return `<div class="search">
  <div>${header("CASE "+pad(c.number)+" / SEARCH "+(p.task+1),DIFFICULTIES[p.difficulty].label+" · "+p.size+" × "+p.size)}
    <h2>${p.title}</h2><p>${p.hint}</p></div>
  ${grid(p)}
  <div class="targets"><div class="small">${directions[p.difficulty]} · ${p.words.length} words</div>
  <div class="words">${p.words.map((w,i)=>`<span>${p.keys.includes(i)?`<b>${p.keys.indexOf(i)+1}.</b> `:""}${w.label}</span>`).join("")}</div></div>
  <div class="decode"><p>In number order, copy the letter just below the first letter of each numbered word.</p>
  <div class="blanks"><b>Clue ${p.task+1}</b>${"<i></i>".repeat(p.keys.length)}</div></div></div>`;
}
const columns=[["Suspect","Scarf","Coat"],["Scene","Floor","Walls"],["Weapon","Metal","Mark"]];
function verdict(c,plan){
  return `<div class="verdict">${header("CASE "+pad(c.number),"Solutions on page "+nextPage(plan,c.number-1))}
  <h2>Record your verdict</h2><p>Compare each pair of clues with the records below. Only one row in each group matches both clues.</p>
  <div class="records">${c.groups.map((group,g)=>`<div class="record"><div><b>${columns[g][0]}</b><b>${2*g+1}. ${columns[g][1]}</b><b>${2*g+2}. ${columns[g][2]}</b></div>
  ${group.map(s=>`<div><span>${h(s.name)}</span><span>${s.attrs[0]}</span><span>${s.attrs[1]}</span></div>`).join("")}</div>`).join("")}</div>
  <div class="answers">${["Killer","Scene","Weapon"].map(a=>`<b>${a}<i></i></b>`).join("")}</div></div>`;
}
function answer(c,part,perPage){
  const start=part*perPage, subset=c.puzzles.slice(start,start+perPage);
  const verdict=c.truth.map((x,g)=>`<p><b>${h(x.name)}</b><br>${columns[g][1]} · ${x.attrs[0]}<br>${columns[g][2]} · ${x.attrs[1]}</p>`);
  return `<div class="solution">${header("CASE "+pad(c.number)+" / ANSWERS","Searches "+(start+1)+" to "+(start+perPage))}
  <h2>${h(c.title)}</h2>
  <div class="keys per-${perPage}">${subset.map(p=>`<div class="tile"><b>${p.task+1}. ${p.code.toUpperCase()}</b>${grid(p,true)}</div>`).join("")}
  ${perPage===3?`<div class="explain">${part===0?`<b>How to check</b><p>Grey letters belong to the search words. Dark squares give the coded evidence.</p><p>Read them in the order of the numbers in the word list.</p>`:`<b>The verdict</b>${verdict.join("")}`}</div>`:""}</div>
  ${perPage===2?`<div class="short-answer"><b>${columns[part][0]} · ${h(c.truth[part].name)}</b> / ${c.truth[part].attrs.join(" + ")}</div>`:""}
  </div>`;
}


export function bookPages(plan){
  const {pages,cases}=plan;
  const out=[titlePage(plan,1),copyrightPage(plan,2)];
  const add=(html,folio=true)=>out.push(sheet(plan,out.length+1,html,folio));
  const reading=(title,body)=>add(`<div class="reading">${heading("FIELD GUIDE")}<h2>${title}</h2>${body}</div>`);
  reading("How to investigate",`<h3>1. Read the case</h3><p>Each mystery stands alone. Start with the scene and its four suspects, then tackle the six searches in order.</p>
  <h3>2. Find the words</h3><p>Circle each listed word in a straight line. Words may share letters. Check the directions printed with the list. Hard puzzles can run backwards.</p>
  <h3>3. Recover the evidence</h3><p>For each numbered word, locate its first letter. Copy the letter one square directly below it, even if the word runs diagonally. Read these letters in numerical order.</p>
  <h3>4. Make an accusation</h3><p>Match clues 1 and 2 to a suspect, 3 and 4 to a room, and 5 and 6 to a weapon. Both details must agree. Check the marked grids at the back.</p>`);
  reading("A practice search",`<p>Find the three words below. Use the letter under the start of each word to discover a colour.</p>
  <div class="sample">${grid({size:6,grid:["LAMPOS","RFKEYJ","WQETOV","NOTEPU","DBHIJA","STYGBF"].map(x=>[...x])})}</div>
  <p class="centre"><b>1. LAMP · 2. KEY · 3. NOTE</b></p>
  <p>Under the L of LAMP is R. Under the K of KEY is E. Under the N of NOTE is D. Together they spell <b>RED</b>.</p>`);
  const list=items=>items.map(([title,n])=>`<div class="toc-row"><span>${h(title)}</span><i></i><b>${n}</b></div>`).join("");
  add(`<div class="contents"><h2>Case files</h2>${list([...cases.map(c=>[pad(c.number)+"   "+c.title,c.page]),["Solutions",7+8*cases.length]])}</div>`);
  add(`<div class="notebook"><h2>Detective’s notebook</h2><div class="ruled">${"<i></i>".repeat(14)}</div></div>`);
  for(const c of cases){
    add(brief(c,plan.config.edition===1,pages));
    for(const p of c.puzzles)add(search(c,p));
    add(verdict(c,plan));
  }
  add(`<div class="divider">${heading("CONFIDENTIAL")}<h2>Solutions</h2><p>Turn over to check your deductions.</p></div>`,false);
  add(`<div class="contents"><h2>Answer index</h2>${list(cases.map((c,i)=>[pad(c.number)+"   "+c.title,nextPage(plan,i)]))}<p>Grey squares mark the words. Dark squares mark the letters used to recover the clues.</p></div>`);
  for(const c of cases)for(let part=0;part<6/pages.solutionsPerPage;part++)add(answer(c,part,pages.solutionsPerPage));
  for(let i=0;i<pages.paddingPages;i++){
    add('<div class="notebook"><h2>Case notes</h2><div class="ruled">'+"<i></i>".repeat(14)+'</div></div>');
  }
  if(out.length!==pages.pageCount)throw new Error("Interior pagination mismatch.");
  return out;
}

