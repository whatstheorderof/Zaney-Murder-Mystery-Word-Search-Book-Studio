import {names} from "./cases.js?v=202";

// Rectangles in original pixels, shared by the screen proof and the PDF writer.
const crop=(file,size,x,y,width,height)=>({
  url:new URL("../assets/"+file,import.meta.url).href,size,x,y,width,height
});
const panoramaPlate=(file,size,rows,titles)=>rows.map(([y,h],setting)=>({
  ...crop(file,size,0,y,size,h),setting,title:titles[setting]
}));
export const panoramas=[
  ...panoramaPlate("scenes.png",1254,[[0,339],[344,286],[636,300],[942,312]],
    ["Moon over the hall","The night train","Lighthouse point","The royal box"]),
  ...panoramaPlate("approaches.png",1254,[[0,317],[319,310],[631,323],[956,298]],
    ["The meadow gate","The country halt","Boats at low tide","Outside the Regent"]),
  ...panoramaPlate("details.png",1254,[[0,313],[315,316],[633,307],[941,313]],
    ["The writing desk","The compartment","The coast path","The dressing room"])
];
export const sceneStyles={varied:"Rotate all panoramas",sketch:"Pen and ink",classic:"Original engravings"};
export function defaultScene(setting,index,volume,mode){
  const plates=mode==="classic"?[0]:mode==="sketch"?[1,2]:[1,2,0];
  return setting+4*plates[(index+volume-1)%plates.length];
}
const plates=["cast-a.png","cast-b.png","cast-c.png"];
export const characters=names.flat().map((name,id)=>{
  const side=1254, col=id%4, row=Math.floor(id/4)%4, unit=side/4;
  if(id===40)return {name,id,...crop(plates[2],side,0,634,300,300)};
  if(id===41)return {name,id,...crop(plates[2],side,301,627,326,326)};
  return {name,id,...crop(plates[Math.floor(id/16)],side,Math.round(col*unit),Math.round(row*unit),313,313)};
});

export function cropMarkup(kind,id){
  const portrait=kind==="portrait";
  const {url,size,x,y,width,height}=(portrait?characters:panoramas)[id];
  const px=width===size?0:100*x/(size-width),py=100*y/(size-height);
  return `<div aria-hidden="true" class="${portrait?"portrait":"engraving"}" data-art="${kind}" data-id="${id}" style="aspect-ratio:${width}/${height};background-image:url('${url}');background-size:${100*size/width}% auto;background-position:${px}% ${py}%"></div>`;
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
