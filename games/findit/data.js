/* Everything you might want to edit lives here.
   Positions use the original drawing's grid: 1536 wide, 768 high. */

/* What winners unlock. Leave as null for no offer, or set it like this:
   { title: "Headline", text: "One line about it.", code: "OPTIONAL", link: "/contact/", button: "Claim it" } */
export const OFFER = null;

/* Things hidden in the city. Each game picks six and gives them new spots. */
export const HIDDEN = [
  { id: "camera", name: "Film camera", make: "Video", url: "/video-production/" },
  { id: "clapper", name: "Clapperboard", make: "Video", url: "/video-production/" },
  { id: "drone", name: "Drone", make: "Video", url: "/video-production/" },
  { id: "mic", name: "Microphone", make: "Music", url: "/music-audio-production/" },
  { id: "guitar", name: "Red guitar", make: "Music", url: "/music-audio-production/" },
  { id: "headphones", name: "Headphones", make: "Music", url: "/music-audio-production/" },
  { id: "record", name: "Record", make: "Music", url: "/music-audio-production/" },
  { id: "paint", name: "Paint can", make: "Branding", url: "/branding-graphic-design/" },
  { id: "coffee", name: "Coffee mug", make: "Branding", url: "/branding-graphic-design/" },
  { id: "phone", name: "Phone", make: "Websites", url: "/web-design/" },
  { id: "bulb", name: "Light bulb", make: "Websites", url: "/web-design/" },
  { id: "robot", name: "Robot", make: "AI automation", url: "/ai-automation/" }
];

/* Things that were always in the drawing. Each game picks four. r is the size of the target. */
export const DRAWN = [
  { id: "lookout", name: "Lookout in red", x: 1194, y: 500, r: 25 },
  { id: "kiss", name: "Heart mouth", x: 580, y: 379, r: 27 },
  { id: "goggles", name: "Googly tower", x: 79, y: 143, r: 26 },
  { id: "hikers", name: "Three hikers", x: 1358, y: 475, r: 32 },
  { id: "crow", name: "Black bird", x: 117, y: 243, r: 21 },
  { id: "grin", name: "Toothy grin", x: 543, y: 636, r: 24 },
  { id: "redeyes", name: "Red eyes", x: 171, y: 678, r: 24 },
  { id: "orange", name: "Giant orange", x: 349, y: 320, r: 17 },
  { id: "busker", name: "Player in yellow", x: 646, y: 226, r: 25 },
  { id: "pink", name: "Pink jacket", x: 1243, y: 535, r: 26 }
];

/* Rooftops an object can stand on: [x, y] of its feet. */
export const SPOTS = [
  [45, 264], [135, 302], [208, 272], [258, 312], [432, 286], [82, 397], [190, 420], [565, 294],
  [732, 322], [655, 394], [782, 428], [575, 433], [675, 430], [645, 470], [245, 499], [485, 448],
  [52, 610], [255, 645], [320, 588], [160, 554], [130, 650], [398, 627], [435, 566], [712, 547],
  [615, 737], [925, 642], [820, 697], [962, 724], [902, 516], [785, 747], [1060, 666], [1108, 704],
  [1172, 712], [1205, 652], [1235, 724], [1295, 630], [1335, 664], [1402, 680], [1446, 656],
  [1508, 629], [1348, 742], [1030, 612], [20, 362], [470, 630], [960, 530]
];
