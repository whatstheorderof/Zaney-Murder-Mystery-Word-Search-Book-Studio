import { drawObject, pushGraphicsState, popGraphicsState, translate, scale, PDFDocument, PDFName, PDFString, grayscale, rgb } from "../vendor/pdf-lib-1.17.1.mjs";
import "../vendor/fontkit-1.1.1.js?v=230";
import {artLibrary,MIN_PPI} from "./artwork.js?v=230";
import { bookPages, pageTrimInsets } from "./book-interior.js?v=230";
import { kdpUploadSheet } from "./kdp-upload.js?v=230";

const point = 72 / 96;
const fontFiles = new Map([
  ["Atkinson Hyperlegible Next", "atkinsonhyperlegiblenext"],
  ["Source Serif 4", "sourceserif4"]
]);

function pdfColor(value) {
  const [r, g, b, opacity = 1] = value.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0, 0];
  if (!opacity) return undefined;
  return r === g && r === b ? grayscale(r / 255) : rgb(r / 255, g / 255, b / 255);
}

async function loadFonts(pdf, plan) {
  pdf.registerFontkit(globalThis.fontkit);
  const families = `${plan.typography.heading} ${plan.typography.body} Atkinson Hyperlegible Next`;
  const fonts = new Map();
  await Promise.all([...fontFiles].filter(([family]) => families.includes(family)).flatMap(([family, file]) => (
    [400, 700].map(async (weight) => {
      const variants = await Promise.all(["latin", "latin-ext"].map(async (subset) => {
        const url = new URL(`../fonts/print/${file}-${weight}-${subset}.ttf`, import.meta.url);
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Unable to load the ${family} print font.`);
        return new Uint8Array(await response.arrayBuffer());
      }));
      // Retain the exact glyphs and metrics used by the preview fonts.
      const faces = [];
      for (const bytes of variants) {
        const font = await pdf.embedFont(bytes, { features: { liga:false, clig:false, dlig:false } });
        faces.push({ font, characters: new Set(font.getCharacterSet()) });
      }
      fonts.set(`${family}/${weight}`, faces);
    })
  )));
  return fonts;
}

function boxOf(rect, origin) {
  return {
    x: (rect.left - origin.left) * point,
    y: (origin.top + origin.height - rect.bottom) * point,
    width: rect.width * point,
    height: rect.height * point
  };
}

function solidRect(page, x, y, width, height, color) {
  if (width > 0 && height > 0 && color) page.drawRectangle({ x, y, width, height, color });
}

function paintBox(page, element, css, box) {
  const { x, y, width, height } = box;
  const fill = pdfColor(css.backgroundColor);
  solidRect(page, x, y, width, height, fill);
  const top = parseFloat(css.borderTopWidth) * point || 0;
  const right = parseFloat(css.borderRightWidth) * point || 0;
  const bottom = parseFloat(css.borderBottomWidth) * point || 0;
  const left = parseFloat(css.borderLeftWidth) * point || 0;
  solidRect(page, x, y + height - top, width, top, pdfColor(css.borderTopColor));
  solidRect(page, x + width - right, y, right, height, pdfColor(css.borderRightColor));
  solidRect(page, x, y, left, height, pdfColor(css.borderLeftColor));
  if (bottom && css.borderBottomStyle === "dotted") {
    page.drawLine({ start: { x, y: y + bottom / 2 }, end: { x: x + width, y: y + bottom / 2 },
      thickness: bottom, color: pdfColor(css.borderBottomColor), dashArray: [bottom, bottom] });
  } else {
    solidRect(page, x, y, width, bottom, pdfColor(css.borderBottomColor));
  }
}

function visibleLines(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const rects = range.getClientRects();
  if (!rects.length) return [];
  const text = node.textContent;
  const lines = [];
  if (rects.length === 1) return [{ start: 0, end: text.length }];
  let offset = 0;
  for (const character of text) {
    const next = offset + character.length;
    range.setStart(node, offset);
    range.setEnd(node, next);
    const rect = range.getBoundingClientRect();
    if (rect.width) {
      const line = lines.at(-1);
      if (line && Math.abs(line.top - rect.top) < 1) line.end = next;
      else lines.push({ start: offset, end: next, top: rect.top });
    }
    offset = next;
  }
  return lines;
}

function fontRuns(text, faces) {
  const runs = [];
  let offset = 0;
  for (const character of text) {
    const font = faces.find((face) => face.characters.has(character.codePointAt(0)))?.font;
    const run = runs.at(-1);
    // Split possible ligatures at the original browser glyph boundary. Static
    // subset fonts do not always map their ligatures back to Unicode.
    const split = offset && /[fF]/.test(text[offset-1]) && /[filt]/.test(character);
    if (run && run.font === font && !split) run.end += character.length;
    else runs.push({ font, start: offset, end: offset + character.length });
    offset += character.length;
  }
  return runs;
}

async function drawFallback(pdf, page, context, css, text, box, baseline) {
  // Preserve browser font fallback for scripts outside the shipped print fonts.
  // Only these short text runs are rasterized, at 480 dpi. Grid lines stay vector.
  const density = 5;
  const { actualBoundingBoxAscent, actualBoundingBoxDescent, actualBoundingBoxLeft, actualBoundingBoxRight, width } = context.measureText(text);
  const left = Math.max(0, actualBoundingBoxLeft) + 1;
  const above = actualBoundingBoxAscent + 1;
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil((left + Math.max(width, actualBoundingBoxRight) + 1) * density);
  canvas.height = Math.ceil((above + Math.max(0, actualBoundingBoxDescent) + 1) * density);
  const painter = canvas.getContext("2d");
  painter.scale(density, density);
  painter.font = context.font;
  painter.fillStyle = css.color;
  painter.textBaseline = "alphabetic";
  painter.fillText(text, left, above);
  const image = await pdf.embedPng(canvas.toDataURL("image/png"));
  page.drawImage(image, { x: box.x - left * point, y: baseline + (above - canvas.height / density) * point,
    width: canvas.width * point / density, height: canvas.height * point / density });
}

async function paintText(pdf, page, node, css, origin, context, fonts) {
  const text = node.textContent;
  if (!text.trim()) return;
  const family = css.fontFamily.split(",")[0].replace(/["']/g, "").trim();
  const weight = Number(css.fontWeight) >= 600 ? 700 : 400;
  const faces = fonts.get(`${family}/${weight}`) ?? [];
  context.font = `${weight} ${css.fontSize} ${css.fontFamily}`;
  const metrics = context.measureText("Hg");
  const range = document.createRange();
  for (const line of visibleLines(node)) {
    const raw = text.slice(line.start, line.end);
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const start = line.start + raw.indexOf(trimmed);
    for (const run of fontRuns(trimmed, faces)) {
      range.setStart(node, start + run.start);
      range.setEnd(node, start + run.end);
      const box = boxOf(range.getBoundingClientRect(), origin);
      const ascent = metrics.fontBoundingBoxAscent || parseFloat(css.fontSize) * .8;
      const descent = metrics.fontBoundingBoxDescent || parseFloat(css.fontSize) * .2;
      const baseline = box.y + box.height * descent / (ascent + descent);
      const value = trimmed.slice(run.start, run.end).replace(/\s+/g, " ");
      if (run.font) {
        page.drawText(value, { x: box.x, y: baseline, font: run.font, size: parseFloat(css.fontSize) * point, color: pdfColor(css.color) });
      } else if (value.trim()) {
        await drawFallback(pdf, page, context, css, value, box, baseline);
      }
    }
  }
}

// Embed the native crop 1:1. The only added pixels are the expendable bleed
// strip, copied directly from the outside edge. Never upsample a print original.
function checkResolution(element,rect){
  const {art,id}=element.dataset;
  const image=artLibrary[art][id];
  const ppi=Math.min(image.width*96/rect.width,image.height*96/rect.height);
  if(!Number.isFinite(ppi)||ppi<MIN_PPI)
    throw Error(`Page ${element.closest(".book-page").dataset.page} has a ${art} below ${MIN_PPI} PPI. Choose a smaller trim.`);
  return image;
}
async function illustrationImage(pdf, element, cache, box) {
  const {art,id}=element.dataset;
  const {url,x,y,width:w,height,fileWidth,fileHeight}=checkResolution(element,element.getBoundingClientRect());
  const sheet=element.closest(".book-page");
  const bleed=art==="scene"&&sheet.dataset.bleed==="extended";
  const extra=bleed?Math.ceil(w*9/(box.width-9)):0;
  const left=sheet.classList.contains("even")?extra:0;
  const width=w+extra;
  if(Math.min(width*72/box.width,height*72/box.height)<MIN_PPI)
    throw Error(`Print image falls below ${MIN_PPI} PPI on page ${sheet.dataset.page}.`);
  const key=[art,id,extra,left].join("/");
  if(cache.objects.has(key))return cache.objects.get(key);
  // A single plate is needed for each group of four portraits. Bound the
  // decoded-image cache independently of PDF object deduplication.
  if(cache.lastUrl!==url){
    const img=new Image();
    img.src=url;
    await img.decode();
    if(img.naturalWidth!==fileWidth||img.naturalHeight!==fileHeight)
      throw Error("Unexpected print source dimensions for "+url.split("/").pop()+". Reload the studio before exporting.");
    cache.lastImage=img;
    cache.lastUrl=url;
  }
  const canvas=document.createElement("canvas");
  canvas.width=w;
  canvas.height=height;
  const ctx=canvas.getContext("2d");
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(cache.lastImage,-x,-y);
  const pixels=ctx.getImageData(0,0,w,height).data;
  const grey=new Uint8Array(width*height);
  for(let row=0;row<height;row++){
    const start=row*width+left;
    for(let col=0;col<w;col++)grey[start+col]=pixels[4*(row*w+col)+1];
    for(let i=0;i<extra;i++){
      if(left)grey[start-1-i]=grey[start+i];
      else grey[start+w+i]=grey[start+w-1-i];
    }
  }
  canvas.width=canvas.height=0;
  const object=pdf.context.flateStream(grey,{Type:"XObject",Subtype:"Image",Width:width,
    Height:height,ColorSpace:"DeviceGray",BitsPerComponent:8});
  const ref=pdf.context.register(object);
  cache.objects.set(key,ref);
  return ref;
}

async function paintPage(pdf, page, sheet, context, fonts, images) {
  const origin = sheet.getBoundingClientRect();

  for (const element of sheet.querySelectorAll(".page-content, .page-content *, .page-folio")) {
    const css = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const box = boxOf(rect, origin);
    if (!rect.width && !rect.height) continue;
    if (element.hasAttribute("data-art")) {
      if (element.dataset.art==="scene" && sheet.dataset.bleed==="extended") {
        // Snap the single continuous panorama to the outside media edge.
        const outer=box.x+box.width;
        if(sheet.classList.contains("even")){box.x=0;box.width=outer}
        else box.width=page.getWidth()-box.x;
      }
      const ref = await illustrationImage(pdf, element, images, box);
      const name = page.node.newXObject("Scene",ref);
      page.pushOperators(pushGraphicsState(),translate(box.x,box.y),scale(box.width,box.height),drawObject(name),popGraphicsState());
    }
    paintBox(page, element, css, box);
    if (element.matches('a[href^="https://"]')) {
      const link = pdf.context.obj({
        Type: "Annot", Subtype: "Link", Border: [0, 0, 0],
        Rect: [box.x, box.y, box.x + box.width, box.y + box.height],
        A: { S: PDFName.of("URI"), URI: PDFString.of(element.href) }
      });
      page.node.addAnnot(pdf.context.register(link));
    }
    for (const node of element.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) await paintText(pdf, page, node, css, origin, context, fonts);
    }
  }
}

export function checkFit(sheet) {
  const body=sheet.querySelector(".page-content");
  const limits=body.getBoundingClientRect();
  const media=sheet.getBoundingClientRect(), bleed=sheet.dataset.bleed==="extended";
  const error=message=>{throw new Error(message+" on page "+sheet.dataset.page+". Shorten the text or choose a larger trim.")};
  const band=body.querySelector(".panorama");
  if(band){
    const r=band.getBoundingClientRect(), target=bleed?media:limits;
    const scene=band.firstElementChild.getBoundingClientRect();
    const css=getComputedStyle(sheet);
    const gutter=parseFloat(css.getPropertyValue("--art-inside"))*96;
    const outside=parseFloat(css.getPropertyValue("--art-outside"))*96;
    const odd=sheet.classList.contains("odd");
    const start=target.left+(bleed&&odd?gutter:0);
    const end=target.right-(bleed&&!odd?gutter:0);
    if(Math.abs(r.left-start)>0.5||Math.abs(r.right-end)>0.5||
       Math.abs(scene.left-media.left-(odd?gutter:outside))>0.5||
       Math.abs(media.right-scene.right-(odd?outside:gutter))>0.5)
      error("Panorama does not fit the trim");
  }
  for(const el of body.querySelectorAll("*")){
    const r=el.getBoundingClientRect();
    const artwork=band?.contains(el);
    const bounds=bleed&&artwork?media:limits;
    const overhang=bleed&&(artwork||el.classList.contains("brief"));
    if(r.width&&(r.right>bounds.right+1.5||r.bottom>limits.bottom+1.5||r.top<limits.top-1.5||r.left<bounds.left-1.5||
        !overhang&&el.scrollWidth>el.clientWidth+2&&el.clientWidth>0))
      error("Content exceeds the safe area");
    if(el.matches(".cast>div")){
      for(const child of el.children){
        const inner=child.getBoundingClientRect();
        if(inner.top<r.top-1.5||inner.bottom>r.bottom+1.5)error("Suspect details overlap");
      }
    }
    if(el.dataset.art)checkResolution(el,r);
    if(el.dataset.art==="portrait"&&(Math.abs(r.width-r.height)>1||r.width<32))error("Insufficient portrait space");
  }
}
async function exportPages(plan, htmlPages, onProgress) {
  const images={objects:new Map(),lastUrl:null,lastImage:null};
  const pdf = await PDFDocument.create();
  pdf.setTitle(plan.config.title);
  pdf.setAuthor(plan.config.author);
  const fonts = await loadFonts(pdf, plan);
  const width = plan.pages.paper.width * 72;
  const height = plan.pages.paper.height * 72;
  const stage = document.createElement("div");
  stage.className = "pdf-layout";
  stage.setAttribute("aria-hidden", "true");
  stage.innerHTML = `<div class="book-pages" data-ink="${plan.config.ink}"></div>`;
  const pages = stage.firstElementChild;
  const context = document.createElement("canvas").getContext("2d");
  document.body.append(stage);
  try {
    for (const [index, html] of htmlPages.entries()) {
      pages.innerHTML = html;
      const sheet = pages.firstElementChild;
      // Initiate font loading before measuring elements for the first page.
      sheet.getBoundingClientRect();
      await document.fonts.ready;
      const page = pdf.addPage([width, height]);
      const trim = pageTrimInsets(plan.pages, index + 1);
      page.setBleedBox(0,0,width,height);
      page.setTrimBox(trim.left * 72, trim.bottom * 72, plan.pages.trim.width * 72, plan.pages.trim.height * 72);
      checkFit(sheet);
      await paintPage(pdf, page, sheet, context, fonts, images);
      onProgress?.(index+1,htmlPages.length);
      if (index % 8 === 7) await new Promise((resolve) => setTimeout(resolve, 0));
    }
    return new Blob([await pdf.save()], { type: "application/pdf" });
  } finally {
    stage.remove();
  }
}

export function exportBookPdf(plan, onProgress) {
  return exportPages(plan, bookPages(plan), onProgress);
}

export function exportKdpUploadPdf(plan) {
  const guide = kdpUploadSheet(plan);
  return exportPages(guide.plan, guide.pages);
}
