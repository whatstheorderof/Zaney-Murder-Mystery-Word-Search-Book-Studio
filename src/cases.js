import {newSettings} from "./new-settings.js?v=240";
// Each setting supplies its own cast, places, vocabulary and four opening cases.
// Additional stories travel between settings when producing a single-theme collection.
export const settings = {
  manor: {
    label: "Country manor", site: "Blackthorn Hall", scene: 0,
    rooms: ["Library", "Ballroom", "Study", "Gallery"],
    roles: ["Housekeeper", "Heir", "Solicitor", "Gardener"],
    words: "avenue ceiling hearth oakwood marble antique silver window library butler garden orchard gallery statue roses hedges chapel gravel fountain willow estate portrait mansion stable guests ballroom parlour crystal velvet hunting dinner carriage stairs mirror garden kitchen linen pewter pantry wicket",
    stories: [
      ["Death at Blackthorn Hall","At midnight, the dinner gong sounded twice. When the guests returned, Sir Edmund was dead and the will he had promised to read lay in ashes. Only four people had stayed behind after supper."],
      ["The Missing Heir","A boy missing for thirty years came home a wealthy man. At dawn the family doctor found him murdered, a faded photograph sewn inside his jacket."],
      ["A Toast to Silence","Lady March raised a glass to the guest who had been selling her letters. Before she could name them, the lamps went out. She never finished the toast."],
      ["The Orchard Bell","Every autumn the oldest picker rang a bell to end the harvest. Tonight it rang hours early. By the time the pickers came indoors, their foreman had been killed."]
    ]
  },
  rail: {
    label: "Vintage railway", site: "Bramblewick Station", scene: 1,
    rooms: ["Waiting room","Parcel office","Buffet","Ticket hall"],
    roles: ["Guard","Traveller","Porter","Stationmaster"],
    words: "railway whistle track tunnel parcel steam express ticket platform carriage station engine smoke clock dining depot sleeper guard porter freight wheels signal driver bridge funnel boiler luggage timetable shuttle journey window cabin suitcase route tracks delay passenger brake arrival wagon return",
    stories: [
      ["The Midnight Express","The last train left on time, yet the station clock stood still at eleven. Beneath it lay a murdered courier. The envelope chained to his wrist held a single blank sheet."],
      ["Ticket for One","Two sisters bought identical tickets. Only one boarded. The other was found dead beside a case holding twice the cash the pair had declared."],
      ["The Lost Valise","A leather case had waited thirteen years in lost property. An hour after asking for it, a retired inspector was killed. His claim ticket bore tomorrow’s date."],
      ["The Silent Whistle","The porter kept a list of every unscheduled stop on the coast line. When the night shift came in, he was dead and the last page had been torn out."]
    ]
  },
  coast: {
    label: "Coastal village", site: "Saltwick Harbour", scene: 2,
    rooms: ["Chart room","Boathouse","Warehouse","Tavern"],
    roles: ["Harbourmaster","Sailor","Innkeeper","Diver"],
    words: "anchor beacon fishing cliffs sandbar water boat driftwood lighthouse coast tackle harbour village seaweed trawler lantern breeze compass cabin ferry gulls shells harbour tide mooring shingle sails storm rope rescue lifeboat buoys sailor kelp beach wreck cargo pier gravel weather",
    stories: [
      ["Low Tide at Saltwick","A foghorn woke the village at four. The keeper was already dead. Someone had laid a trail of wet footprints towards the jetty, but the tide had been out for hours."],
      ["The Lantern Code","Three flashes from the cliffs brought the customs officer ashore. His body was discovered before sunrise, his signal book open at the code for betrayal."],
      ["A Sailor’s Debt","Old Gideon paid his debts in gold salvaged from a wreck. On the day he was to name his diving partner, someone killed him and left the gold untouched."],
      ["The Last Ferry","A passenger vanished from the ferry queue with a bag of pearls. By dawn the bag had washed up empty and its owner had been found murdered on shore."]
    ]
  },
  stage: {
    label: "West End theatre", site: "The Regent Theatre", scene: 3,
    rooms: ["Green room","Foyer","Wardrobe","Royal box"],
    roles: ["Director","Actor","Prompter","Critic"],
    words: "theatre drama scene tickets velvet curtain melody stage actors lights opera dancer music costume script balcony stagehand powder makeup scenery director chorus encore audience usher foyer mask rehearsal singer violin piano limelight spotlight comedy tragedy mirror playbill ballet interval wiggle",
    stories: [
      ["The Final Curtain","The company bowed to an empty royal box. Its only occupant, a critic who had threatened to expose the director, had been murdered during the interval."],
      ["A Role to Die For","Three actors shared one leading role. The fourth, who had just been promised it for the tour, was found dead before the cast list went up."],
      ["The Broken Bow","The first violin missed her cue. Behind the scenes the conductor found her dead, her bow snapped in half and a stranger’s name written on her score."],
      ["The Dress Rehearsal","A stage manager called a halt when a prop went missing. The company searched the building. They found the missing prop first, then the murdered designer."]
    ]
  },
  ...newSettings
};
export const destinations=Object.values(settings);
export const settingOptions={
  mixed:"Mixed settings · all eight",discover:"New settings only",heritage:"Original settings only",...settings
};
export const extras = [
 ["A Letter in Wax","A blackmailer sent four identical letters demanding payment. All four recipients came to the meeting. One killed the writer before a penny changed hands."],
 ["The Thirteenth Chime","At the thirteenth stroke of a faulty clock, a scream rang out. The clockmaker lay dead. His invoice showed he had repaired that very clock just hours earlier."],
 ["A Pocket of Silver","The murdered jeweller carried four silver coins. Each had been engraved with a different initial, and each initial belonged to someone still inside the building."],
 ["An Unwelcome Guest","The invitation asked the guests to bring a secret. A journalist brought a notebook instead. When the doors were unlocked, the journalist was dead and the notebook gone."],
 ["The Vanishing Ink","An accountant arrived with evidence of a fraud. By morning the figures in his ledger had faded to nothing. Whoever killed him left a trail no ink could erase."],
 ["The Black Ribbon","For a week, the auctioneer received a black ribbon in the post each morning. The eighth was found tied around the wrist of the murdered man."],
 ["The Counterfeit","An expert declared the miniature a forgery and offered to explain after tea. No explanation came. Someone had killed her and returned the original to its frame."],
 ["The Sunday Caller","A stranger made the same telephone call every Sunday for a year. Today, the line fell silent halfway through a sentence. Police arrived to find the caller dead."]
];
export const names = [
 "Iris Hollow Bram Vale Nell Ash Corin Pike", "Theo Finch Clara Reed Ada Wells Otis Hart",
 "Mara Stone Kit Ward Priya Lane Hugo Marsh", "Nora Blake Felix Grey Tess Lake Arlo Quinn",
 "Basil Moss June Bell Ralph Snow Grace Hill", "Dora King Robin Swift Olive May Ezra Wood",
 "Jasper Shaw Ivy Rose Nina Dale Hugh Bates", "Lydia West Bert Mason Lucy Ford James Rice",
 "Mabel Cole Peter Day Elsa Green Louis Hunt", "Alma Frost Max North Vera Fox Ian Glass",
 "Asha Gill Elsie Page Ellis Hale Ned Brooke", "Mina Cross Leon Grey Nora Field Percy Penn"
].map(line=>line.match(/\S+ \S+/g));

export const evidence = [
 ["The eyewitness","A witness caught a glimpse of the killer’s scarf. Recover its colour.","scarves scarves pocket sleeve jacket buckle collar button gloves leather shoes ribbon thread fibres pattern stain needle cotton fabric pocket woollen cloth sample zipper dress lacing tailor cloak lining badge"],
 ["A torn seam","A strand caught on the victim’s watch identifies the killer’s coat fabric.","thread seamstress label fabric tailor spindle woollen stitch drape sample pattern sleeve bobbin scissors pocket lining needle weave strand trace buttons police witness pocket suspect search ribbon stitch"],
 ["Underfoot","A fragment on the victim’s heel identifies the floor at the murder scene.","floorboard dusting scrape trace print marks powder footprint runner matting polish brush bristle scene fragment polish sample sweep window trail skirting corner doorway heel stain debris splinter"],
 ["A fleck of paint","The victim’s cuff brushed against a freshly painted wall. Find the wall colour.","paint brush primer palette frame artist drying canvas flecks stain swatch colour plaster surface roller stroke shade bottle stain trace reveal ladder pigment matching sample patch bucket"],
 ["The laboratory","The lab has identified the metal that left a trace in the wound.","sample metal handle blade weapon weight magnet metalwork polish testing chemist expert report record stain force impact victim evidence swab detective analysis trace powder fibre witness"],
 ["The maker’s mark","An impression in soft wax reveals the emblem stamped on the weapon.","makers stamp emblem symbol marking crest imprint waxwork design maker artisan seal signet badge figure carving detail pattern engraving evidence weapon search detective verdict proof motive arrest"]
];
export const general = "secret mystery clue murder suspect evidence proof reveal arrest motive verdict alibi detective witness interview puzzle report message note scrap letter diary record missing glance shadow pocket silence night search trail figure whisper lantern hidden lock tracks ledger pencil folder ticket chain travel signal envelope handle clock curtain window candle velvet desk witness silver paper knife";
export const traits = [
  ["blue","rust","green","gold","plum","pink","teal","grey"],
  ["wool","linen","silk","tweed","denim","satin"],
  ["pine","slate","stone","brick","tiles","cork"],
  ["cream","white","amber","black","grey","jade","rose","blue"],
  ["brass","iron","steel","copper"],
  ["star","moon","leaf","rose","bird","lion","fish","tree"]
];
export const weapons = ["Poker","Hammer","Candlestick","Letter opener","Dagger","Mallet","Paperweight","Fire tongs"];


// Independent accounts lead to the same six fields on the evidence record.
export const accounts=[
 [
  ["The glass reflection","A polished window reflected the fleeing killer. What colour scarf did the witness see?"],
  ["Loose threads","Several threads clung to the latch. Which fabric was the killer’s coat made of?"],
  ["The overturned chair","A chip trapped in the leg of a chair identifies the floor where the struggle took place."],
  ["The decorator’s bill","The invoice for repainting the room after the murder lists the original wall colour."],
  ["An expert opinion","A local metalworker examined a shaving from the weapon. Which metal did the expert identify?"],
  ["A collector’s sketch","A collector drew the weapon before it went missing. Which emblem appears on the handle?"]
 ],
 [
  ["A hurried sketch","A child drew the figure leaving the scene. Which colour did the child use for the scarf?"],
  ["The cloakroom ticket","The cloakroom log describes the coat worn by the murderer. Recover its fabric."],
  ["A telltale footprint","Debris from the scene was caught in a boot. What kind of floor did it come from?"],
  ["A damaged photograph","A photograph taken at the scene has faded. Restore the original colour of the walls."],
  ["The missing inventory","An inventory records what the missing weapon was made of. Identify the metal."],
  ["The silver negative","A close-up of the weapon shows a stamped design. Identify the mark."]
 ],
 [
  ["The last message","The victim described a scarf in a hurried note. Which colour links it to the killer?"],
  ["The tailor’s book","A repair receipt reveals the material of the killer’s coat. Decipher the entry."],
  ["Dust on the hem","Dust caught in the victim’s hem matches the floor at the scene. Identify its material."],
  ["Behind the frame","A patch of wall hidden behind a picture preserved the room’s true colour. What was it?"],
  ["The broken tip","A tiny fragment broke off the murder weapon. What metal did the analyst find?"],
  ["A wax rubbing","An old rubbing preserves the emblem on the weapon. Find the mark that completes your case."]
 ]
];

