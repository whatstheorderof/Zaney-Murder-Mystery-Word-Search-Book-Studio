import {newCast,newViews} from "./new-settings.js?v=240";
import {names} from "./cases.js?v=240";
import {additionalNames,additionalProfiles} from "./second-collection.js?v=240";
import {plateSizes} from "./plate-sizes.js?v=240";

export const MIN_PPI=300;
function files(key){
  return {
    url:new URL("../assets/print/"+key+".png",import.meta.url).href,
    preview:new URL("../assets/previews/"+key+".webp",import.meta.url).href
  };
}
export const panoramas=[
  "Moon over the hall","The night train","Lighthouse point","The royal box",
  "The meadow gate","The country halt","Boats at low tide","Outside the Regent",
  "The writing desk","The compartment","The coast path","The dressing room",
  "The walled garden","The signal box","The boatyard","The orchestra pit",
  "The sundial terrace","The booking hall","The lifeboat house","Up in the flies",
  ...newViews.flat()
].map((title,id)=>{
  const [width,height]=plateSizes[id];
  const setting=(id<20?0:4)+id%4;
  return {title,id,setting,...files("panorama-"+id),fileWidth:width,fileHeight:height,x:0,y:0,width,height};
});
export const characters=[...names.flat(),...additionalNames,...newCast.map(([name])=>name)].map((name,id)=>({
  name,id,...files("cast-"+Math.floor(id/4)),fileWidth:1254,fileHeight:1254,
  x:id%2*627,y:Math.floor(id/2)%2*627,width:627,height:627
}));
export const artLibrary={portrait:characters,scene:panoramas};
export const sceneStyles={
  all:`All ${panoramas.length} panoramas`,places:"Alternate views",varied:"Original rotation",sketch:"Detail views",classic:"Opening views"
};
export function defaultScene(setting,index,volume,mode,edition){
  if(edition>=4){
    const views=panoramas.filter(p=>p.setting===setting);
    const sequence={
      all:views.map((_,i)=>i),classic:[0],places:views.length===3?[1,2]:[3,4],
      varied:views.length===3?[0,1,2]:[1,2,0],sketch:[1,2]
    }[mode];
    return views[sequence[index%sequence.length]].id;
  }
  // Preserve the original rotations for saved books. Each new mixed volume
  // advances three places so the next book sees the other two views first.
  const options={all:[1,3,0,4,2],places:[3,4],classic:[0],sketch:[1,2],varied:[1,2,0]}[mode];
  const start=(volume-1)*(mode==="all"?3:1);
  return setting+4*options[(index+start)%options.length];
}

export function composition(pages,id){
  const sceneWidth=pages.paper.width-pages.panorama.inside-pages.panorama.outside;
  return {sceneWidth,ppi:Math.floor(panoramas[id].width/sceneWidth)};
}
export function cropMarkup(kind,id,previewOnly=false){
  const {url,preview,fileWidth,fileHeight,x,y,width,height}=artLibrary[kind][id];
  const px=width===fileWidth?0:100*x/(fileWidth-width);
  const py=height===fileHeight?0:100*y/(fileHeight-height);
  const css=kind==="portrait"?"portrait":"engraving";
  return `<div aria-hidden="true" class="${css}" data-art="${kind}" data-id="${id}" style="aspect-ratio:${width}/${height};background-image:url('${previewOnly?preview:url}');background-size:${100*fileWidth/width}% auto;background-position:${px}% ${py}%"></div>`;
}
export function panoramaMarkup(id){
  return `<div class="panorama">${cropMarkup("scene",id)}</div>`;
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
export const profiles=[...company,...additionalProfiles,...newCast.map(([,name,role])=>[name,role])].map(([name,role],id)=>({name,role,id}));
