/* Everything the app lists. Show dates, captions and merch come from /tour/ and /shopify/, so update them here when those pages change.
   "end" is the last day a show or video is current. Past shows drop out of the app and videos about them get a notice. */
const TRACK = { stoopid: '\n♪ Palm Trees by Stashbox', marley: '\n♪ Reggae Time by Stashbox' };
const TAGS = { stoopid: '#slightlystoopid #stoopidheads', marley: '#stephenmarley #oldsoul #reggae' };
const SHOWS = [
  { artist: 'stoopid', end: '2026-12-08', month: 'Dec', day: '8', what: 'Q101 Twisted', where: 'Aragon Ballroom, Chicago, IL', act: 'Tickets', link: 'https://link.seated.com/f817eda4-7ef7-4501-8040-b97db5892546' },
  { artist: 'stoopid', end: '2026-12-11', month: 'Dec', day: '11', what: 'Ugly Sweater Holiday Party', where: 'Desert Diamond Arena, Glendale, AZ', act: 'Tickets', link: 'https://link.seated.com/d23ec394-ee87-4617-ae7e-e88237bb561d' },
  { artist: 'stoopid', end: '2027-01-13', month: 'Jan', day: '9–13', what: 'Closer To The Sun 2027', where: 'Riviera Maya, Mexico. Sold out', act: 'Waitlist', link: 'https://link.seated.com/c3da4c46-4971-4528-8b36-b1c5b38a0c07/2' },
  { artist: 'stoopid', end: '2027-01-16', month: 'Jan', day: '16', what: '98.7 ALTer EGO', where: 'Kia Forum, Inglewood, CA', act: 'Info', link: 'https://link.seated.com/9a3015af-513f-49e9-b373-6ba1263b8637' },
  { artist: 'stoopid', end: '2027-03-11', month: 'Mar', day: '11', what: 'Reggae Rise Up Florida', where: 'Vinoy Park, St. Petersburg, FL', act: 'Tickets', link: 'https://link.seated.com/5a3675e5-0230-4d89-8bc9-f3d624edd389' },
  { artist: 'marley', end: '2026-11-11', month: 'Nov', day: '11', what: 'Welcome To Jamrock Reggae Cruise', where: 'Miami, FL', act: 'Tickets', link: 'https://www.bandsintown.com/t/108425118' },
  { artist: 'marley', end: '2027-02-10', month: 'Feb', day: '4–10', what: 'Jam Cruise', where: 'Miami, FL', act: 'Tickets', link: 'https://www.bandsintown.com/t/108601188' },
];
const ARTISTS = {
  stoopid: {
    name: 'Slightly Stoopid', line: "Road Trippin' sunsets, seagulls and skulls.", tour: 'https://www.slightlystoopid.com/tour',
    kits: [['Tour posts', '20 stills and 4 videos with captions', '/tour/stoopid/'], ['Merch posts', '5 products in 4 templates', '/shopify/stoopid/']],
    store: 'https://slightlystoopid.shop.redstarmerch.com/',
    merch: [['Skull Kiss Storm Tie Dye Tee', 's-tee', '#7f95ad', 'skull-kiss-storm-tie-dye'], ['Seagull Hat Navy/Khaki', 's-hat', '#b99a6b', 'seagull-hat-navykhaki'], ['Big Wave Bottle', 's-bottle', '#e8b04a', 'big-wave-bottle'], ['Smoking Skull Zip Hoodie', 's-hoodie', '#c9c4b8', 'smoking-skull-og-logo-zip-hoodie'], ['Seagull Blanket', 's-blanket', '#2bb5a6', 'seagull-blanket']],
  },
  marley: {
    name: 'Stephen Marley', line: 'Lion, leaf and Old Soul in the Jah Army colors.', tour: 'https://www.stephenmarleymusic.com/tour',
    kits: [['Tour posts', '20 stills and 4 videos with captions', '/tour/stephen/'], ['Merch posts', '5 products in 4 templates', '/shopify/stephen/']],
    store: 'https://stephenmarley.shop.redstarmerch.com/',
    merch: [['Old Soul 2LP', 'm-lp', '#c9a227', 'XZLPSM01/old-soul-2lp'], ['Lion & Leaf Camo Hoodie', 'm-camo', '#7d9470', 'XZCMSM08/lion-leaf-camo-sleeved-hoodie'], ['Lion & Leaf Tee', 'm-tee', '#b5382a', 'XZCTSM36/old-soul-album-lion-leaf-tee'], ['Lion & Leaf Hoodie', 'm-hoodie', '#e0a914', 'XZCMSM07/old-soul-album-lion-leaf-hoodie'], ["Speaker & Leaf Women's Tee", 'm-wtee', '#3c8757', 'XZCTSM37/old-soul-speaker-leaf-womens-tee']],
  },
};
/* first = the first show the video mentions, end = the last one. body is shared by both captions unless fb is given. */
const VIDEOS = [
  { id: 'stoopid_reel', artist: 'stoopid', title: 'Tour reel: every date', first: '2026-12-08', end: '2027-03-11', link: ARTISTS.stoopid.tour, body: 'Every date, one reel: Chicago, Glendale, Closer To The Sun, the Kia Forum and St. Pete.' },
  { id: 'stephen_reel', artist: 'marley', title: 'Tour reel: both sailings', first: '2026-11-11', end: '2027-02-10', link: ARTISTS.marley.tour, body: 'Two sailings out of Miami: Welcome To Jamrock Reggae Cruise (Nov 11) and Jam Cruise (Feb 4–10).' },
  { id: 'party', artist: 'stoopid', title: 'MultiCam at a birthday party', party: true },
  { id: 'stoopid_spin_hat', artist: 'stoopid', title: 'Now spinning: Seagull Hat', end: '2026-12-08', link: SHOWS[0].link, body: 'A record spins, the seagull hat floats, Chicago is next: Dec 8 at the Aragon Ballroom with Dirty Heads.' },
  { id: 'stephen_spin_lp', artist: 'marley', title: 'Now spinning: Old Soul 2LP', end: '2026-11-11', link: SHOWS[5].link, body: 'The Old Soul 2LP on the platter, Welcome To Jamrock Reggae Cruise on the calendar: Nov 11, Miami.', fb: 'The Old Soul 2LP on the platter, Welcome To Jamrock Reggae Cruise Nov 11, Miami.' },
  { id: 'stoopid_spin_bottle', artist: 'stoopid', title: 'Now spinning: Big Wave Bottle', end: '2026-12-08', link: SHOWS[0].link, body: 'Wave, palm, sun. The Big Wave Bottle rides the record to Chicago, Dec 8.', fb: 'The Big Wave Bottle rides the record to Chicago, Dec 8 at the Aragon Ballroom.' },
  { id: 'stephen_spin_hoodie', artist: 'marley', title: 'Now spinning: Camo Hoodie', end: '2026-11-11', link: SHOWS[5].link, body: 'Old Soul spins, the Lion & Leaf camo hoodie floats, Jamrock is next: Nov 11 in Miami.' },
  { id: 'stoopid_count', artist: 'stoopid', title: 'Countdown: Chicago', end: '2026-12-08', link: SHOWS[0].link, body: 'The countdown to Chicago is on. Dec 8, Aragon Ballroom, with Dirty Heads.' },
  { id: 'stephen_count', artist: 'marley', title: 'Countdown: Jamrock', end: '2026-11-11', link: SHOWS[5].link, body: 'The countdown to Welcome To Jamrock Reggae Cruise is on. Nov 11, Miami.' },
];
const DROPBOX = {
  film: 'https://www.dropbox.com/scl/fi/3mtlwqw5p439e9iassgou/Elettro-Silverback-Full-Narration.mp4?rlkey=0xvex31m33jirlyarmju07cks',
  party: 'https://www.dropbox.com/scl/fi/pnl8glbfelnlfinq22oei/MultiCam-Slightly-Stoopid-Party-Walkthrough-9x16-v1.mp4?rlkey=uqix5accmi2soerfpee7zmdk8',
};
