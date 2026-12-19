// The scene number is the setting ID used by the editor and by saved books.
// Each location has its own evidence rooms, search vocabulary and cast roles.
export const newSettings={
  college:{
    label:"Oxford college",site:"Bellwether College",scene:4,
    rooms:["Old library","Chapel","Dining hall","Common room"],
    roles:["Librarian","Scholar","Tutor","Coxswain"],
    words:"books chapel porter lecture gown rowing oars tutor scholar velvet college inkstone fountain degree paper library bicycle punt river spire tower bell clock medal Latin grammar leather poetry essay thesis fellow candles binding volume pages music choir cricket bells organ boat race chest keys sword summer Oxford gates lantern mortar reading"
  },
  liner:{
    label:"Ocean liner",site:"RMS Nightingale",scene:5,
    rooms:["Ballroom","Purser’s office","Lounge","Radio room"],
    roles:["Captain","Passenger","Steward","Purser"],
    words:"liner ocean captain funnel cabins voyage deck lifeboat sailor luggage purser compass radio wireless chart anchor pilot berth whistle rope port waves tide stars engine bridge cruise cargo cabin gangway paddle uniform trumpet dinner steward launch baggage customs passport lifebelt horizon seagull railing rivet Atlantic watch brass foghorn gulls harbour"
  },
  museum:{
    label:"Natural history museum",site:"The Aldwych Museum",scene:6,
    rooms:["Fossil hall","Bird gallery","Archive","Workshop"],
    roles:["Curator","Naturalist","Keeper","Collector"],
    words:"museum cabinet glass exhibit display fossil bones skull mineral enamel drawer label archive plaster bronze sabre marble sample insects tiger feather geology ivory lantern beetle moth skeleton shell amber crystal granite stone lizard fern whale tusk horns beetles gallery curator scales eagle antler compass journal specimen hammer tray quartz case"
  },
  alpine:{
    label:"Alpine hotel",site:"Hotel Silberwald",scene:7,
    rooms:["Ski room","Tea salon","Card room","Wine cellar"],
    roles:["Guide","Guest","Instructor","Concierge"],
    words:"hotel winter ski snow sleigh skis boots slopes cable pine ice trees peaks valley ridge lodge storm wool pass glacier rope guides sled snowdrift summit track piste lantern gloves chalet bell frost scarf luggage tram stairs icicle skating toboggan firs stove fire hearth cocoa porter silver window dinner guest torch alpine goggles blanket"
  }
};

// IDs 20–31 follow the print sheets, one view of each setting per row.
export const newViews=[
  ["The college quad","The Atlantic crossing","The fossil hall","The snowy approach"],
  ["The old library","First-class dining","The specimen drawers","The cable car"],
  ["The boathouse","The wheelhouse","The animal gallery","Fireside at Silberwald"]
];

// The same face can play two different, editable parts.
export const newCast=[
  ["Lettice Fox","Martha Booth","Archivist"],["Gilbert Vale","Rowland Nye","Historian"],["Etta Green","Joy James","Organist"],["Leo Park","Clive Bain","Oarsman"],
  ["Conrad Marsh","Lewis Rook","Commodore"],["Viola Wilde","Sybil Hart","Heiress"],["Peter Lau","Henry Lee","Navigator"],["Eva Lane","Elsa Bird","Wireless clerk"],
  ["Janet Scott","Irene Dew","Botanist"],["Ashok Roy","Arun Paul","Geologist"],["Bertram Snow","Clyde Wall","Taxidermist"],["Molly Sykes","Bess Archer","Illustrator"],
  ["Franz Moser","Otto Frei","Mountaineer"],["Lucille Brand","Adele Huber","Pianist"],["Greta Weiss","Clara Wolf","Skater"],["Karl Ritter","Max Baum","Hotelier"],
  ["Ivor West","Michael Flint","Student"],["Esther Wynn","Laura Jones","Patron"],["Caleb Holland","James Hope","Dean"],["Olivia Cane","Ida Gale","Reporter"],
  ["Sylvia Reed","Joan Perry","Singer"],["Horace Root","Charles Hogg","Surgeon"],["Louisa Knight","Alice Sands","Dressmaker"],["Colin Finch","Daniel Briggs","Cadet"],
  ["Sydney Marks","Donald Crane","Ornithologist"],["Anita Das","Lila Sethi","Chemist"],["Betty Slade","Mary Wren","Benefactor"],["Nelson Drew","Eric Pierce","Explorer"],
  ["Anna Vogel","Klara Graf","Skier"],["Bruno Keller","Hans Lutz","Head waiter"],["Josef Beck","Emil Lang","Caretaker"],["Helga Stein","Rosa Mayer","Photographer"]
];

// Twelve dedicated cases per destination. Leave the three deductions open.
export const newStories=[
 [
  ["The Uncut Pages","A don accused his rival of stealing a chapter from a rare book. By morning the accuser was dead. The only copy in Oxford lay before the inspector, its pages still joined along the top."],
  ["A Seat at High Table","A place was laid at High Table for a fellow who had drowned in 1908. The bursar took one look at the place card and left without his soup. He was found murdered before the port went round."],
  ["The Ninth Oar","Eight men rowed back from practice with a ninth oar across their knees. It bore the name of a former captain. They went to return it and found the old man dead, still in his rowing colours."],
  ["The Wrong Degree","The printer queried a degree certificate made out to a college dog. The dean asked him to bring it over in person. When he arrived the dean had been murdered and the dog was waiting at the gate."],
  ["A Bell for Matins","Young Ellis was paid a penny a minute to ring the chapel bell. On Monday the bell went on for an hour. Someone had killed Ellis, and his pay lay in sixty neat pennies on the porter’s desk."],
  ["The Scholar’s Bicycle","The lecturer rode a red bicycle and took the saddle indoors to discourage thieves. The night he was murdered the bicycle stayed put. A second saddle was delivered by the last post."],
  ["Seven Lines of Latin","The examiner wrote seven lines of Latin on the blackboard, then excused himself. He never came back. While the police were looking for his killer, a student pointed out that the lines were a will."],
  ["Fines Outstanding","The librarian waived every fine except the one on an atlas borrowed on the day of his birth. He was murdered that evening. The atlas came back in the morning with a fresh map pasted over Oxford."],
  ["The Chapel Tenor","The chapel tenor charged half a crown to sing at weddings and a shilling to keep quiet at them. The Saturday he was murdered three brides came to claim a refund. There had been just one wedding."],
  ["The Prize Essay","Six scholars put their names to a single essay. Only the last page was in the winner’s hand. The judge called them all back to explain. By the appointed hour he was dead."],
  ["A Vote by Candlelight","The fellows voted by dropping beans into a silver cup. There were eleven fellows and twelve beans. The warden called for a second ballot. This time there were ten fellows and one murder."],
  ["The Porter’s Almanac","The porter had kept forty years of visitors’ names in a little red book. The inspector, looking up the night of the murder, found his own name in the porter’s hand. He had never been inside the college."]
 ],
 [
  ["A Berth for Two","Two passengers held tickets for the same berth. Each produced a photograph of the other and asked to travel alone. When the ship cleared Southampton one of them was already dead."],
  ["The Captain’s Waltz","At sea the captain always danced the first waltz with the oldest lady aboard. On Friday she refused him. The last man to ask her, she said, had just been murdered."],
  ["Five Bells","At five bells a boy went to collect a chess move from a passenger who played by post. He found the man murdered. A reply to the move had already arrived, written on the back of tonight’s menu."],
  ["The Empty Lifebelt","During boat drill a steward found a lifebelt stitched shut with red silk. Inside was a photograph of a man waving from the quay. The man was aboard after all, and somebody had killed him."],
  ["A Message for Nobody","The wireless operator received a birthday greeting addressed to an empty cabin. He took it round himself. His relief found him murdered, with a reply in his pocket already paid for."],
  ["Breakfast at Sea","A passenger sent back his breakfast grapefruit with a sovereign in the hollow of each half. The steward kept one and handed the other to the purser. When they went to ask about the tip, the man was dead."],
  ["The Ship’s Sweep","The prize went to whoever guessed the distance sailed by noon. A retired pilot won to the nearest yard for three days running. On the fourth he was murdered. His unopened guess was right again."],
  ["The Honeymoon Trunk","The bride remembered packing a blue dress in the bottom of the trunk. Her husband swore it was green. The porter who unpacked it was killed that night. The police found two dresses."],
  ["Postage Due","Three days out, a letter arrived bearing that morning’s Southampton postmark. The recipient laughed and promised to show the trick at dinner. The table was laid for one more than survived the afternoon."],
  ["A List to Port","The purser made a list of everyone who had asked for a seat on the port side. A passenger paid him ten pounds for it. Before the ink was dry the buyer was dead and every seat had changed hands."],
  ["The Painted Porthole","A painter was paid to cover a porthole with a view of the open sea. He finished just as land came into sight. By the time the pilot boarded, the painter had been murdered and the paint was gone."],
  ["The Last Launch","A launch took the ship’s doctor ashore before dusk. His bag came back alone. The doctor was found murdered aboard that night, and the boatman insisted he had never made a second trip."]
 ],
 [
  ["The Missing Rib","The schoolboy had counted the ribs on the great skeleton every Saturday since Easter. Today there was one too many. The man who mounted the beast came to see for himself and never left the museum alive."],
  ["A Moth in January","A live moth fluttered out of a drawer sealed in 1876. The keeper caught it in his hat and sent for the director. By the time she arrived the keeper had been murdered and the moth was neatly labelled."],
  ["An Eye for Glass","A visitor offered to buy back the glass eye of a stuffed lion. The director thought it a fine joke until the man was found murdered that afternoon. In his pocket was the matching eye, set in a gold ring."],
  ["The Collector’s Stamp","A tiny blue crown marked every specimen in the old collection. The new owner found the same crown on the sole of his shoe. He was killed on the day he arranged to have the mark examined."],
  ["The Fifth Egg","The nest held four eggs when it went on display. On Tuesday it held five. A visiting naturalist took the fifth away in a cotton bag. That night he was murdered. The bag contained four eggs."],
  ["A Penny Admission","Admission was free, yet a queue formed each day to pay a penny to a man in a green coat. Nobody on the staff knew him. When he was murdered, the queue formed as usual at half past ten."],
  ["The Amber Fly","A dealer offered the museum a fly trapped in amber. The insect wore a tiny ring round one leg. Before the experts could read the number on it, somebody killed the dealer."],
  ["Nocturnal Habits","For a week the night watchman had been turning the stuffed owl to face the wall. At dawn it always faced the door again. This morning the bird faced the wall and the watchman lay dead."],
  ["The Donor’s Conditions","A widow gave the museum a whale on condition that nobody weighed it. The chairman ordered a set of scales. He was murdered before they arrived, and the widow asked for her whale back."],
  ["The Fossil Hunter","A woman brought in a stone bearing the print of a three-toed foot. The professor recognised the stone from his own garden path. He was found murdered a day later. His gardener had just laid a new path."],
  ["The Model Village","Among the tiny figures in a model of a prehistoric settlement stood a man in a modern suit. The sculptor admitted it was a portrait. The sitter, long believed missing, had been murdered that very morning."],
  ["An Open Invitation","The exhibition opened with a private view for twelve guests. Every invitation had been cut from the same map. When the host was killed the police put the pieces together. One street was missing."]
 ],
 [
  ["The Last Cable Car","The last car came down through the cloud carrying a single pair of skis. The attendant recognised the initials. Their owner had been murdered at the hotel while everyone was watching the mountain."],
  ["A Room with a View","The guest paid double for a view of the glacier, then had the curtains sewn shut. On the morning of his murder the stitches were intact. A fresh photograph of the glacier lay among his letters."],
  ["The Third Ski","Two skis went into the rack and three came out, all marked with the same initials. Their owner asked the manager to fetch a saw. When he returned, the skier was dead and the third ski had gone."],
  ["The Fondue Fork","At dinner anyone who lost a piece of bread in the pot had to pay a forfeit. A jeweller lost three pieces and surrendered his watch. He was murdered that night. At dawn every clock in the hotel stopped."],
  ["The Missing Echo","Each afternoon a guest blew a horn and waited for the mountain to answer. Yesterday the answer came first. His companions laughed until they realised he was absent. A search turned up his body at the hotel."],
  ["The Red Sledge","A red sledge was delivered to the oldest guest with a card wishing him a happy seventh birthday. He went quite pale. The sledge was still in its wrapping when he was found murdered."],
  ["An Hour of Sunshine","The hotel promised a refund for every day without sunshine. A visitor kept his own careful tally. On the day he was murdered the manager paid up for a week in June, when the hotel had been closed."],
  ["A Telegram from the Pass","An English visitor sent a telegram saying he had survived an avalanche. There had been no avalanche. The reply came after he was killed. It asked him, quite politely, to try again."],
  ["The Forbidden Waltz","The hotel orchestra struck up a waltz that had been banned for twenty years. A guest got up to leave and never returned. He was found murdered with a dance card dated twenty years earlier."],
  ["The Snow Line","The snow reached the windowsills overnight. A boy pressed his nose to the glass and saw, at eye level, a neat row of visiting cards planted in the drift. The man whose name they bore had been murdered during the storm."],
  ["A Borrowed Coat","The coat check girl knew the man by his habit of tipping her with a chocolate. On the night of his murder two men claimed his coat, ten minutes apart. She had a chocolate from each of them."],
  ["The Ice Portrait","The ice sculptor carved a portrait of a guest he claimed never to have met. An hour later the guest was murdered. As the ice melted, the corner of a photograph appeared just beneath the chin."]
 ]
];

// Two more stories for each of the original settings.
export const extraLocal=[
 [
  ["The Rose Catalogue","Every rose at Blackthorn was named for a member of the family. A nursery sent a bill for one more. The baronet went to ask the gardener whose name was on the label. He was murdered before he could tell us."],
  ["Sunday Best","The butler laid out mourning clothes for the whole household on Saturday. Nobody had died. By Sunday morning the master had been murdered, and the only black suit missing was his own."]
 ],
 [
  ["A Ticket to Nowhere","The booking clerk sold a ticket to a station that had vanished under a reservoir. A second customer asked for the same destination. By the time the clerk called the inspector, the first customer was dead."],
  ["The Milk Train","The dairyman complained that all his churns had come back full. The liquid inside was clean rainwater. He took the matter up with the railway company and was murdered while waiting for the reply."]
 ],
 [
  ["The Borrowed Anchor","The mayor lent his anchor to the village pageant. It took six men to bring it ashore and one child to carry it back. By then somebody had murdered the mayor, and the tide had turned."],
  ["A Net of Pearls","A fisherman brought up a broken necklace in his net. He gave one pearl to each of his crew and kept the clasp. That night he was killed. By dawn the necklace was back in the jeweller’s window."]
 ],
 [
  ["The Safety Curtain","The safety curtain came down on a scene nobody had rehearsed. A stagehand was taking a bow in evening dress. He was found murdered before the next performance. The suit belonged to the theatre’s owner."],
  ["The Invisible Audience","The leading man insisted on a dress rehearsal for an audience of one. The box office sold a single ticket. When the actor was murdered the police found the ticket torn into four, a piece in each suspect’s pocket."]
 ]
];
