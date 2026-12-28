// Everything on the menu. Prices are temporary estimates, except the ones marked real:1 (regular MultiCam product prices).
// p = price · o = sizes to choose from · q = can order more than one (value = how many at a time) · u = what one is called
const MENU = [
 {id:'sculpture', n:'Sand sculpture', page:'art', t:'Carved by hand on your beach, at your venue or on a table.', items:[
  {id:'beach', n:'Beach sculpture', img:'surf', t:'Built from the sand on your beach, with your logo or your idea.', o:[['Small, about 4 ft',2500],['Medium, about 6 ft',5000],['Showpiece, 7 ft or more',12000]]},
  {id:'anywhere', n:'Sculpture away from the beach', img:'mville', t:'We bring the sand to your hotel, mall, lobby or trade show.', o:[['Small, 5 tons',6500],['Medium, 10 tons',9500],['Showpiece, 20 tons or more',15000]]},
  {id:'tabletop', n:'Table top sculpture', img:'tabletop', t:'A sculpture on a stand. Works very well indoors.', o:[['One sided',1500],['Seen from all sides',3000]]},
  {id:'proposal', n:'Marriage proposal', img:'proposal', t:'The big question, carved in sand and ready at sunset.', o:[['Classic',1500],['Classic Plus, with lanterns and seats',2950]]},
  {id:'wedding', n:'Wedding sculpture', img:'wedding', t:'Your names, your date and your own design.', o:[['Classic',3000],['Large',7500]]},
  {id:'dining', n:'Dining and seating', img:'dining', t:'Sofas and a table made of sand, set for dinner.', o:[['For 2',2400],['For 8',4900]]},
  {id:'ground', n:'Ceremonial ground breaking', img:'ground', t:'A sculpted wall with your logo, ready for the shovels.', o:[['Single wall',4500],['Wide wall, 30 ft',8500]]}]},
 {id:'painting', n:'Sand painting and murals', page:'art', t:'Your logo or your picture, painted by hand.', items:[
  {id:'logo', n:'Logo sand painting', img:'pepsi', t:'Your logo in full color on the beach, big enough for a group photo.', o:[['20 ft wide',2500],['40 ft wide',4800],['80 ft wide',9000]]},
  {id:'wedpaint', n:'Wedding sand painting', img:'wedpaint', t:'Your names on the beach with all your guests around them.', o:[['Names and date',1800],['With your own design',2800]]},
  {id:'aerial', n:'Aerial sand art', img:'vv', t:'Made to be seen from a drone, a balcony or a plane.', o:[['One lot of beach',4500],['Giant',9500]]},
  {id:'mural', n:'Custom mural', img:'mural', t:'Hand painted on your wall, indoors or outside.', o:[['Up to 80 sq ft',3500],['Up to 200 sq ft',7500],['Whole building side',15000]]}]},
 {id:'lessons', n:'Lessons and team days', page:'art', t:'Everybody gets sand on their hands.', items:[
  {id:'family', n:'Family sculpting lesson', img:'family', t:'Learn the tricks from the Sandman, tools included. The first 2 hours are $400 an hour, every hour after that is $300. In 3 hours you build a castle, in 5 a family showpiece.', o:[['2 hours',800],['3 hours, save $100',1100],['4 hours, save $200',1400],['5 hours, save $300',1700]]},
  {id:'clinic', n:'Team clinic and competition', img:'clinic', t:'Teams learn, build and compete. He is the judge.', o:[['Up to 30 people',2500],['Up to 80 people',4500],['Up to 150 people',9750]]}]},
 {id:'bigger', n:'Add to the art', page:'art', t:'Extras for any sculpture or painting.', items:[
  {id:'color', n:'Sculpture with color', img:'vikings', t:'Painted by hand, on top of the carving.', p:750},
  {id:'lights', n:'Lights for the night', img:'lexus', t:'Light lines or spots, so it shines after dark.', p:850},
  {id:'extraday', n:'Extra sculpting day', img:'carve', t:'More size and more detail.', p:2500, q:1, u:'day'},
  {id:'second', n:'Second sculptor', img:'united', t:'For tight schedules and very large pieces.', p:1500, q:1, u:'day'},
  {id:'touchup', n:'Touch-up visit', img:'gym', t:'He comes back and makes it look new again.', p:600, q:1, u:'visit'},
  {id:'travel', n:'Travel outside South Florida', img:'easter', t:'He has worked as far as Grand Cayman.', o:[['Florida',650],['Rest of the US, minimum',3500,1],['Outside the US, minimum',5750,1]]}]},
 {id:'simple', n:'Simple photos and videos', page:'packages', t:'Taken by the Sandman himself while he works. One price for the set.', items:[
  {id:'sphotos', n:'Photos from the Sandman', img:'espn', t:'About 10 to 15 photos, while he works and of the finished piece.', p:250},
  {id:'svideos', n:'Video clips from the Sandman', img:'gym', t:'1 to 4 short videos, ready to post.', p:450}]},
 {id:'collections', n:'Content collections', page:'content', t:'A planned set for your brand, filmed with several cameras. Choose one.', one:1, items:[
  {id:'social', n:'Social', img:'k-hands', t:'Weeks of posts from one day.', p:1750},
  {id:'brand', n:'Brand', img:'k-team', t:'Posts, your website and your screens.', p:3500},
  {id:'campaign', n:'Campaign', img:'k-night', t:'Everything, for a launch or a big event.', p:7500}]},
 {id:'videos', n:'Single videos', page:'content', t:'Pick only the ones you want.', items:[
  ['grow','Watch it grow','k-half','The whole day in one minute, from bare sand to finished piece.','60 s, time-lapse',450],
  ['making','The making-of film','carve','The full story with the artist, the brand and the guests.','2 to 3 min, wide',1500],
  ['logoup','Your logo appears','k-logo','Your mark is carved line by line until it stands there.','20 s, vertical',250],
  ['slow','Sand in slow motion','k-hands','Falling sand, water and brush strokes.','10 to 15 s, vertical',200],
  ['before','Before and after','k-before|switch','Empty beach on one side, the finished piece on the other.','8 s, vertical',150],
  ['stage','Stage by stage','octo','A short clip each time something new takes shape.','15 s each, all day',400],
  ['reveal','The reveal','k-night','The cover comes off, the lights go on, the crowd sees it.','30 s, vertical and wide',350],
  ['walk','The walk-around','mville','One slow trip around the piece.','20 s, wide',200],
  ['teaser','The teaser','k-before','“What is he building?” Posted before anyone knows.','10 s, vertical',150],
  ['product','Your product on the sand','k-can','Your product becomes part of the scene.','15 s, vertical and square',350],
  ['adcut','The ad cuts','lexus','Tight, with your music and your logo at the end.','6, 15 and 30 s',900],
  ['artist','A word from the artist','k-talk','What the piece means and why he made it for you.','45 s, vertical and wide',300],
  ['team','A word from your team','k-team','Your host or your boss, in front of the finished piece.','30 s, vertical and wide',300],
  ['above','View from above','k-drone','The size of it, the beach and your logo from the air.','15 s, wide',450],
  ['loop','The silent loop','surf','Plays without end and without sound on lobby screens.','30 s, wide',250],
  ['count','The countdown','k-half','Three, two, one hours to go.','10 s each, stories',200],
  ['react','Guest reactions','k-guests','Real faces at the moment they see it.','20 s, vertical',250],
  ['guestfilm','Filmed by your guests','f1crowd','Guests scan a code and film. You choose what is used.','Many clips, vertical',350],
  ['angles','Every angle at once','k-half|k-drone','The same moment from all the cameras together.','20 s, MultiCam frame',300],
  ['recap','The event recap','pepsi','The people, the piece and the mood of your day.','60 s, vertical and wide',600],
  ['duosong','Acoustic Duo songs','duo','Each song as its own video, from several cameras.','1 song each',250],
  ['bandsong','Full Stage Band live','band','The big songs, the lights and the crowd singing.','1 song each',400],
  ['sandsong','From sand to song','switch','He puts down the shovel, picks up the guitar and sings.','45 s, vertical',300],
  ['wave','The last wave','k-tide','The sea takes the piece back.','20 s, vertical',150]
 ].map(a=>({id:'v-'+a[0],n:a[1],img:a[2],t:a[3],s:a[4],p:a[5]}))},
 {id:'photos', n:'Photo sets', page:'content', t:'Edited, full size, ready for posts, press and print.', items:[
  ['hero','The hero shot','k-night','3 photos',150],['logo','Your logo, up close','gym','5 photos',150],['team','Your team with the piece','united','5 photos',200],['work','The artist at work','carve','10 photos',250],
  ['above','From above','vv','5 photos',300],['product','Your product','k-can','8 photos',350],['guests','Your guests','duowide','15 photos',300],['hands','Hands and tools','k-logo','5 photos',150],
  ['paint','Paintings and murals','mural','5 photos',150],['singer','The singer','close','8 photos',250],['wide','The wide view','f1','5 photos',150],['hours','Hour by hour set','k-before|k-half','12 photos',300]
 ].map(a=>({id:'p-'+a[0],n:a[1],img:a[2],t:a[3],p:a[4]}))},
 {id:'cam', n:'360 Cam', page:'360-cam', t:'A robot camera in the middle of your event. It turns all the way around and follows the action by itself.', items:[
  {id:'camfollow', n:'Follow the Sandman', img:'cam-follow', t:'The camera turns with him while he digs, carves and talks. You get a making-of film with him always in the picture.', p:750},
  {id:'camspin', n:'Same spin, every hour', img:'cam-spin', t:'One slow full turn from the same spot, each hour. The empty beach fills up and the art grows, in one video.', p:500},
  {id:'camsong', n:'From sand to song', img:'switch', t:'He puts down the shovel and walks to the stage, all in one shot. For events with SAND AND BAND.', p:350},
  {id:'camcorn', n:'Cornhole cam', img:'cam-corn', t:'It turns to whoever is throwing. You get the best throws, with your brand on both boards.', p:500},
  {id:'camring', n:'The guest circle', img:'cam-ring', t:'Friends stand around the camera and cheer while it turns past every face. A 360 party video for each group.', p:750},
  {id:'camin', n:'Inside the sand', img:'cam-in', t:'The Sandman builds a ring around the camera, and it looks out all day. The sculpture’s own view.', p:950}]},
 {id:'music', n:'Custom music', page:'music', t:'Songs made for your brand, for your social media videos.', items:[
  {id:'song', n:'A song about your brand', img:'studio', t:'Your brand, product or slogan in the words, in the style you like.', p:600, q:1, u:'song'},
  {id:'instr', n:'Music without words', img:'k-hands', t:'Your own sound for clips, screens and ads.', p:350, q:1, u:'track'},
  {id:'library', n:'Audio library, 6 songs', img:'duoclose', t:'Ready before the event, so every new clip can have your music right away.', p:2900}]},
 {id:'band', n:'SAND AND BAND', page:'band', t:'He sculpts all day and sings at night. Choose one show.', one:1, items:[
  {id:'duo', n:'Acoustic Duo', img:'duo', t:'Two musicians, up close, next to the sculpture.', p:2200},
  {id:'fullband', n:'Full Stage Band', img:'band', t:'A real concert with drums, bass, stage and lights.', p:4950},
  {id:'bothshows', n:'Both shows', img:'switch', t:'The duo at sunset, the full band after dark.', p:7150}]},
 {id:'bandx', n:'Add to the show', page:'band', t:'Extras for the duo or the full band.', items:[
  {id:'sound', n:'Sound and power', img:'close', t:'If your venue has none.', o:[['For the duo',450],['For the full band',2800]]},
  {id:'stage', n:'Stage and lights', img:'band', t:'A stage at the sculpture, with show lights.', p:3500},
  {id:'filmshow', n:'Film the whole show', img:'duowide', t:'All cameras, every song as its own video.', p:1800}]},
 {id:'books', n:'Photo books', page:'books', t:'The book of your day makes itself from the best photos. 20 pages.', items:[
  {id:'hc11', n:'Hardcover, 11.5 × 8.5 in', bk:1, t:'The one most people keep on the table.', p:60, q:1, u:'book', real:1},
  {id:'hc14', n:'Large hardcover, 14 × 10.5 in', bk:2, t:'For the owner, the lobby and the boss.', p:70, q:1, u:'book', real:1},
  {id:'sc11', n:'Softcover, 11.25 × 8.25 in', bk:3, t:'Light, for guests and partners.', p:45, q:1, u:'book', real:1}]},
 {id:'products', n:'Shirts, coffee, prints and giveaways', page:'gear', t:'With the photos and videos of your day. Free US shipping on shirts, books and coffee.', items:[
  {id:'tee', n:'T-shirt', art:'tee', t:'Your picture on the front, S to 5XL.', p:35, q:1, u:'shirt', real:1},
  {id:'coffee', n:'Coffee, 12 oz bag', art:'bag', t:'Your own label, front and back.', p:39.99, q:1, u:'bag', real:1},
  {id:'snap', n:'Snap and Win gifts', img:'k-guests', t:'Pre-paid gifts for the first guests who film your sculpture. You set the number and the items.', q:1, u:'winner', real:1, dyn:1, link:'snap-and-win.html'},
  {id:'poster', n:'Poster, 18 × 24 in', art:'poster', t:'The finished piece, ready to frame. Shipping $4.99.', p:29.99, q:1, u:'poster', real:1},
  {id:'canvas', n:'Canvas, 16 × 20 in', art:'poster', t:'For the office wall or the lobby. Shipping $7.99.', p:69.99, q:1, u:'canvas', real:1}]},
 {id:'gear', n:'Your brand on the beach', page:'gear', t:'Seen by everyone who walks by, and in every photo. Approve 8 to 14 days before.', items:[
  {id:'flag', n:'Tall wind flag', art:'flag', t:'Next to the sculpture, printed on both sides.', p:750, q:1, u:'flag'},
  {id:'artistshirt', n:'Branded shirt for the Sandman', art:'crew', t:'Your logo on the man everyone is filming.', p:200},
  {id:'crewshirts', n:'Branded shirts for the crew', art:'crew', t:'Same design for everyone who helps.', p:45, q:1, u:'shirt'},
  {id:'qrsign', n:'Custom sign with QR code', art:'sign', t:'Printed for your event. Guests scan it and land where you want them.', p:200, q:1, u:'sign'},
  {id:'cornhole', n:'Custom branded cornhole set', art:'corn', t:'Made for your brand and set up next to the sand, so people stop, play and stay. After the event we mail it to you.', p:699, q:1, u:'set'}]},
 {id:'ar', n:'Augmented reality', page:'ar', t:'Guests point a phone at the sand, and it comes alive. No app to install.', items:[
  {id:'arfinish', n:'The sculpture comes alive', img:'k-night', t:'Guests scan it, and it moves, glows and tells your story.', o:[['The finished piece',1500],['All day, 3 stages',2850]]},
  {id:'arsee', n:'See it before it is there', img:'k-before', t:'In the morning, the phone shows the finished sculpture on the bare sand.', p:1850},
  {id:'arqr', n:'Scan and scratch', img:'ar-sign', t:'One code on the beach sign, a scratch card with your offer, then your own sign-up page.', p:1150},
  {id:'arhour', n:'A winner every hour', img:'k-guests', t:'One guest an hour gets 10 minutes to make a free product. You pre-pay the gifts in Snap and Win.', p:600},
  {id:'arshop', n:'Your products in AR', img:'k-can', t:'Guests see your products on the sand, with a button to your own shop.', p:950},
  {id:'overlay', n:'Custom AR overlay', img:'ar-octohat', t:'A hat, mask or frame made for your brand.', p:600, q:1, u:'overlay'},
  {id:'archar', n:'Custom AR character', img:'ar-josh2', t:'A drawn character with its own moves and sounds.', p:1150, q:1, u:'character'},
  {id:'argame', n:'AR game with your brand', img:'ar-discohead', t:'Guests catch your product with their face. The score goes to the Live screen.', p:2150}]},
 {id:'live', n:'Elettro MultiCam services', page:'multicam', t:'What happens on phones and screens, during your event and after.', items:[
  {id:'dash', n:'Live client dashboard', img:'k-logo', t:'Photos and videos arrive while he is still sculpting. Included with every collection.', p:700},
  {id:'guestcam', n:'Guests film with you', img:'k-guests', t:'They type a 6-digit code or scan it. You approve what is shown.', p:1000},
  {id:'screen', n:'Live screen at the event', img:'k-half', t:'Guest photos, clips and the build on a big screen.', p:1800},
  {id:'party', n:'Party for your guests', img:'k-night', t:'Shout-outs, games, AR camera and big moments on the Live screen.', p:1500},
  {id:'goodie', n:'Goodie Bag', art:'bag', t:'You pay in advance, and your guests make their own product. For 5 guests.', p:350, q:1, u:'5 guests'},
  {id:'moderator', n:'Live moderator', img:'k-team', t:'A person who checks every guest post before it is shown. 3 hours.', p:400, q:1, u:'3 hours'},
  {id:'showdesk', n:'Show desk', img:'duowide', t:'A producer and a moderator run up to 4 screens.', p:2300, q:1, u:'day'},
  {id:'producer', n:'Producer edit', img:'k-talk', t:'A digital producer works on your videos with you.', p:500, q:1, u:'edit'},
  {id:'keep', n:'Keep everything for 1 year', img:'octo', t:'All photos and videos stay online for your team.', p:375},
  {id:'api', n:'In your own app or website', img:'k-team', t:'The live build, videos and products on your pages.', p:5000}]}
];
const IT = {}; MENU.forEach(g=>g.items.forEach(i=>{i.g=g.id; IT[i.id]=i}));
const PROD = ['books','products']; // 15% off when ordered before the day of the event

// What a collection already contains, so nobody pays twice for the same piece
const INC = {
 social:['v-grow','v-reveal','v-logoup','v-teaser','v-slow','p-hero','p-work','dash'],
 brand:['v-grow','v-reveal','v-logoup','v-teaser','v-slow','v-product','v-making','v-artist','v-loop','v-before','p-hero','p-work','p-logo','p-team','p-wide','dash']
};
INC.campaign=[...INC.brand,'v-adcut','v-team','v-above','v-walk','v-stage','v-react','v-recap','v-count','p-above','p-product','p-guests','p-hours','dash'];
const ROWS=[['Vertical clips for social','6','12','20'],['Watch it grow','Vertical','Vertical, wide','Every shape'],['The reveal','✓','✓','✓'],['Logo and product clips','1','3','6'],['The making-of film','','2 minutes','3 minutes'],['Artist and team talks','','1','3'],['Ad cuts, 6, 15, 30 s','','','✓'],['Silent loop for screens','','✓','✓'],['View from above','','','✓'],['Edited photos','20','40','80'],['Live dashboard and alerts','✓','✓','✓']];

// Ready-made examples. [item, size, how many]
const SETS=[
 {n:'Logo on the beach',img:'bcs',t:'A painted logo for the group photo. Simple photos, done.',i:[['logo',0],['sphotos'],['svideos']]},
 {n:'Launch day',img:'lexus',t:'A sculpture with your brand, a month of posts, and gifts for the team.',i:[['beach',1],['lights'],['brand'],['flag',0,2],['crewshirts',0,6],['hc11',0,10]]},
 {n:'The full Sandman experience',img:'switch',t:'Showpiece, campaign, music and a concert at the end.',i:[['beach',2],['campaign'],['library'],['duo'],['filmshow'],['guestcam'],['flag',0,2],['artistshirt'],['hc11',0,25],['tee',0,60],['coffee',0,100]]}
];

// Holiday windows: first day, last day, name, smallest event he takes. Amounts and dates are examples.
const HOL=[['2027-01-01','2027-01-03','New Year’s',7500],['2027-02-12','2027-02-14','Valentine’s weekend',5000],['2027-03-26','2027-03-28','Easter weekend',5000],['2027-04-30','2027-05-02','Race weekend',15000],['2027-05-09','2027-05-09','Mother’s Day',5000],['2027-05-28','2027-05-31','Memorial Day weekend',7500],['2027-07-02','2027-07-05','July 4 weekend',7500],['2027-09-03','2027-09-06','Labor Day weekend',7500],['2027-11-25','2027-11-28','Thanksgiving weekend',7500],['2027-12-01','2027-12-05','Art week',10000],['2027-12-24','2027-12-26','Christmas',10000],['2027-12-30','2027-12-31','New Year’s Eve',15000]];
// Sample calendar for the preview. b = booked, h = on hold, x = not working, number = how many are looking
const DAYS={'2027-05':{1:'b',2:'b',5:'h',8:'h',10:'x',11:'x',12:'x',15:3,16:2,19:'b',20:'b',22:4,28:2,29:3},'2027-01':{9:'b',16:'b',23:'h',30:2},'2027-02':{6:'b',12:'b',13:'b',14:'h',20:2,27:'b'},'2027-03':{6:'b',12:'h',13:'b',19:2,20:4,26:'b',27:3},'2027-04':{3:'b',10:2,17:'b',24:3,30:'b'},'2027-06':{5:2,12:'h',19:3,26:'b'},'2027-07':{2:'h',3:4,4:'b',17:2},'2027-08':{14:2},'2027-09':{4:3,5:2},'2027-10':{9:2,30:'h'},'2027-11':{6:2,26:3},'2027-12':{1:'h',2:'b',3:'b',4:4,5:3,24:2,31:5}};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];

// The live MultiCam system this site works with. Put Sandman's MultiCam profile name in handle, and the profile page shows the real one.
const MC={site:'https://dev.multicam.elettro.com',handle:''};
// What lands on the client's dashboard on the day: [time, picture, title, kind]
const DAY=[[8.3,'k-before','The teaser','10 s video'],[9.5,'carve','The first cuts','5 photos'],[10.9,'k-hands','Sand in slow motion','12 s video'],[11.7,'k-half','Halfway there','15 s video'],[12.2,'k-logo','Your logo appears','20 s video'],[13.1,'k-guests','Guest reactions','20 s video'],[14.5,'k-talk','A word from the artist','45 s video'],[15.4,'k-can','Your product on the sand','15 s video'],[16.6,'k-team','Your team with the piece','6 photos'],[17.8,'k-night','The reveal','30 s video'],[18.5,'switch','From sand to song','45 s video'],[19.7,'duo','Acoustic Duo, first song','1 song']];

// Snap and Win: what a guest can win (price with shipping) and the photos they can use. likes = sample numbers
const GIFTS=[['tee','T-shirt',35],['coffee','Coffee, 12 oz bag',39.99],['poster','Poster, 18 × 24 in',34.98],['book','Softcover photo book',45]];
const SHOTS=[['k-night',48,'Ana'],['octo',41,'Luis'],['k-drone',37,'Chris'],['surf',29,'Priya'],['k-hands',22,'Tom'],['k-guests',18,'Jo'],['duo',15,'Sam'],['k-tide',11,'Kim']];
const GUESTS=['Maya','Diego','Grace','Omar','Lena','Marcus','Ivy','Noah','Rosa','Eli'];

// AR page: overlays guests can try. [picture, name, group]
const LENS=[['sandcastle','Sandcastle crown','Made for sand art'],['octohat','Octopus hat','Made for sand art'],['pirate','Pirate','Any event'],['dino','Dino','Any event'],['boss','VIP','Any event'],['masquerade','Masquerade','Any event'],['discohead','Disco head','Any event'],['santa','Santa','Holidays'],['reindeer','Reindeer','Holidays']];
