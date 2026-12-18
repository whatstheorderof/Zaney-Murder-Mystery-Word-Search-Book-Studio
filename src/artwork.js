import {names} from "./cases.js?v=220";


export const MIN_PPI=300;
function crop(key,box){
  const [fileWidth,fileHeight]=key.startsWith("scene-")?
    (key==="scene-4"?[2103,748]:[2172,724]):[1254,1254];
  const [x,y,width,height]=box??[0,0,fileWidth,fileHeight];
  return {url:new URL("../assets/print/"+key+".png",import.meta.url).href,
    fileWidth,fileHeight,x,y,width,height};
}
export const panoramas=[
  "Moon over the hall","The night train","Lighthouse point","The royal box",
  "The meadow gate","The country halt","Boats at low tide","Outside the Regent",
  "The writing desk","The compartment","The coast path","The dressing room"
].map((title,id)=>({title,setting:id%4,...crop("scene-"+id)}));
function quadrant(type,id){
  const key=type+"-"+Math.floor(id/4);
  return crop(key,[(id%2)*627,Math.floor(id/2)%2*627,627,627]);
}
export const characters=names.flat().map((name,id)=>({name,id,...quadrant("cast",id)}));
export const details=panoramas.map((_,id)=>quadrant("detail",id));
export const artLibrary={portrait:characters,scene:panoramas,detail:details};
export const sceneStyles={varied:"Rotate all panoramas",sketch:"Pen and ink",classic:"Wood engravings"};
export function defaultScene(setting,index,volume,mode){
  const options=mode==="classic"?[0]:mode==="sketch"?[1,2]:[1,2,0];
  return setting+4*options[(index+volume-1)%options.length];
}

// Keep the large print sizes full width with an extra drawing on the binding side.
// The outside panorama and the companion are separate, unscaled PDF originals.
export function composition(pages,id){
  const full=pages.paper.width-pages.panorama.inside-pages.panorama.outside;
  const scene=panoramas[id];
  const pair=full>7.001||full*MIN_PPI>scene.width||pages.trim.layout==="landscape";
  const sceneWidth=pair?full*.77:full;
  const detailWidth=pair?full*.20:0;
  return {full,pair,sceneWidth,detailWidth,ppi:Math.floor(Math.min(
    scene.width/sceneWidth,pair?details[id].width/detailWidth:Infinity))};
}
export function cropMarkup(kind,id){
  const {url,fileWidth,fileHeight,x,y,width,height}=artLibrary[kind][id];
  const px=width===fileWidth?0:100*x/(fileWidth-width);
  const py=height===fileHeight?0:100*y/(fileHeight-height);
  const css={portrait:"portrait",scene:"engraving",detail:"vignette"}[kind];
  return `<div aria-hidden="true" class="${css}" data-art="${kind}" data-id="${id}" style="aspect-ratio:${width}/${height};background-image:url('${url}');background-size:${100*fileWidth/width}% auto;background-position:${px}% ${py}%"></div>`;
}
export function panoramaMarkup(pages,id){
  const {pair}=composition(pages,id);
  return `<div class="panorama"><div class="plate${pair?" paired":""}">${pair?cropMarkup("detail",id):""}${cropMarkup("scene",id)}</div></div>`;
}

// A second company for each portrait. A profile can be renamed or recast freely.
const company=[
  ["Edith Pym","Cook"],["Lionel Carr","Auctioneer"],["Violet Ames","Companion"],["Walter Dale","Gamekeeper"],
  ["Francis Yeo","Inspector"],["Lilian Rook","Journalist"],["Rose Abbott","Booking clerk"],["Albert Short","Engineer"],
  ["Maud Tucker","Fishmonger"],["Tom Lennox","Boatbuilder"],["Leela Bose","Doctor"],["Daniel Fry","Customs officer"],
  ["Joyce Hume","Designer"],["George Winn","Understudy"],["Agnes Dyer","Dresser"],["Sidney Long","Producer"],
  ["Cecil Pratt","Vicar"],["Ellen Hunt","Tenant"],["Arthur Birch","Surveyor"],["Doris Webb","Aunt"],
  ["Phyllis Pike","Typist"],["Martin Quinn","Bookkeeper"],["Daphne Ross","Buffet manager"],["Jack Farley","Messenger"],
  ["Henry Cotton","Pilot"],["Pearl Doyle","Photographer"],["Nancy Dodd","Shopkeeper"],["Fred Tozer","Fisherman"],
  ["Sybil Kent","Singer"],["Frank Bolton","Agent"],["May Forster","Dancer"],["Gordon Wade","Stage manager"],
  ["Enid Stokes","Nurse"],["Harold Banks","Valuer"],["Evelyn White","Niece"],["Ernest Mann","Chauffeur"],
  ["Beatrice Snow","Postmistress"],["Samuel Clarke","Conductor"],["Joan Lacey","Widow"],["Stanley March","Ticket clerk"],
  ["Uma Kapoor","Chemist"],["Winifred Dunn","Landlady"],["Charles Drake","Shipowner"],["Bill Fisher","Deckhand"],
  ["Celia Walsh","Costumier"],["Victor Byrne","Pianist"],["Margaret Shaw","Playwright"],["Robert Mott","Manager"]
];
export const profiles=company.map(([name,role],id)=>({name,role,id}));
