/*
  Elettro One-Sheet Library: the single list behind elettro.com/blog.

  To add a one-sheet, copy one entry in SHEETS below and change it:
    id          short unique name, lowercase with dashes
    title       what the sheet is called
    collection  one or more collection ids from COLLECTIONS
    image       preview image (JPG or PNG), path from the site root
    pdf         optional, downloadable PDF
    page        optional, a web page for the sheet (for example one built from /blog/template/)
    date        YYYY-MM-DD, original sheet date
    added       YYYY-MM-DD, date added to this library; newest additions show first
    summary     one sentence for the card
    section     optional, a sub-section of the collection page, e.g. "how-to" (listed in that collection's sections)
    thumb       optional, card picture for a very tall sheet
    tall        optional, true for a very tall sheet: it opens at reading width and scrolls

  QA sheets (test checklists) live in QA below, stacked by project, and only
  show on /blog/qa/ and the QA tile. This site is public: never add a sheet
  that shows a password, join code, scannable QR code or private name.

  Case studies live in CASE_STUDIES below. They are web pages, not one-sheets:
  each shows as a wide card at the top of /blog/ and of its collection page
  (/blog/multicam/), in the order listed, and opens its page.

  To add a whole new collection, add it to COLLECTIONS and copy any
  folder like /blog/os/ to /blog/<new-id>/, changing the id in its HTML.
*/
window.ELETTRO_LIBRARY = {
  CASE_STUDIES: [
    { id: "randy-bernsen", title: "Randy Bernsen show: 7 cameras, one phone", collection: ["multicam"],
      page: "/casestudy/multicam/randybernsen/", image: "/casestudy/multicam/randybernsen/img/hero.jpg",
      pdf: "/casestudy/multicam/randybernsen/randy-bernsen-case-study-en.pdf",
      languages: [{ code: "he", name: "עברית", page: "/casestudy/multicam/randybernsen/he/" }, { code: "de", name: "Deutsch", page: "/casestudy/multicam/randybernsen/de/" }],
      date: "2026-12-30", summary: "How 4 GoPros, 2 iPhones and an iPad filmed one concert, started from a mobile phone, with every clip in one event. With a stage map and a 90 second video." }
  ],
  COLLECTIONS: [
    { id: "os", name: "Elettro OS", color: "#2efd7c",
      tagline: "Autonomous social publishing and the content engine behind it.",
      link: { href: "https://os.elettro.com/", label: "Explore Elettro OS" } },
    { id: "multicam", name: "Elettro MultiCam", color: "#81ecff",
      tagline: "Every phone in the room, cut into one multi-cam video.",
      sections: [{ id: "concepts", name: "Concepts" }, { id: "how-to", name: "How-To" }],
      link: { href: "/multicam/", label: "Explore MultiCam" } },
    { id: "ar", name: "Elettro AR", color: "#a18eff",
      tagline: "Augmented reality that opens in the camera, no app to install.",
      link: { href: "/ar/", label: "Explore Elettro AR" } },
    { id: "web-dev", name: "Elettro Web Dev", color: "#ffd24a",
      tagline: "Websites, web apps and mobile builds.",
      link: { href: "/portfolio/", label: "View Portfolio" } },
    { id: "mall", name: "Elettro Mall", color: "#ff7a6b",
      tagline: "Elettro Street: the rooms, storefronts and experiences in the Mall.",
      link: { href: "/mall/", label: "Visit the Mall" } },
    { id: "seo-aio", name: "SEO / AIO Reports", color: "#25f4ee",
      tagline: "Search and AI-answer visibility scorecards and optimization reports.",
      link: { href: "/clients/", label: "View Client Reports" } },
    { id: "niches", name: "Business Solutions for Niches", color: "#e1306c",
      tagline: "Packaged Elettro solutions for specific industries.",
      link: { href: "/", label: "Explore Elettro Solutions" } },
    { id: "stashbox-radio", name: "Stashbox Radio", color: "#f8c84c",
      tagline: "Original music, visual experiences, augmented reality and connected media.",
      link: { href: "https://stashbox.com/radio/", label: "Listen to Stashbox Radio" } }
  ],

  SHEETS: [
    // MultiCam concepts: ideas with their own page, not for sale yet.
    {"id":"multicam-coffee-year","title":"A Year of Coffee with Stashbox (Concept)","collection":["multicam"],"section":"concepts","page":"/blog/multicam/concept/coffee/subscription/","image":"/blog/multicam/concept/coffee/subscription/coffee-subscription-page-1.jpg","thumb":"/blog/multicam/concept/coffee/subscription/art/sheet-1.jpg","pdf":"/blog/multicam/concept/coffee/subscription/MultiCam-Coffee-Subscription-Two-Pager-v5.pdf","date":"2027-01-01","added":"2027-01-01","summary":"One event becomes 12 coffee labels, a new bag every month. Try the label builder."},
    {"id":"multicam-coffee-year-randy-bernsen","title":"Randy Bernsen: A Year of Coffee (Concept)","collection":["multicam"],"section":"concepts","page":"/blog/multicam/concept/coffee/subscription/randybernsen/","image":"/blog/multicam/concept/coffee/subscription/randybernsen/randy-bernsen-coffee-page-1.jpg","thumb":"/blog/multicam/concept/coffee/subscription/randybernsen/art/sheet-1.jpg","pdf":"/blog/multicam/concept/coffee/subscription/randybernsen/Randy-Bernsen-Coffee-Subscription-Two-Pager-v1.pdf","date":"2027-01-01","added":"2027-01-01","summary":"One night at Savor Cinema becomes 12 coffee labels, with Savor Cinema branding on every bag."},
    {"id":"multicam-coffee-slightly-stoopid","title":"Slightly Stoopid: Coffee Worth Keeping (Proposal)","collection":["multicam"],"section":"concepts","page":"/blog/multicam/concept/coffee/subscription/slightlystoopid/","image":"/blog/multicam/concept/coffee/subscription/slightlystoopid/slightly-stoopid-coffee-page-1.jpg","thumb":"/blog/multicam/concept/coffee/subscription/slightlystoopid/art/sheet-1.jpg","pdf":"/blog/multicam/concept/coffee/subscription/slightlystoopid/Slightly-Stoopid-Coffee-Pitch-v1.pdf","date":"2027-01-01","added":"2027-01-01","summary":"A proposal to the band: 12 numbered coffee bags, one a month, with labels that join into four prints."},
    // Stashbox Radio - existing published one-sheets from stashbox.com/radio/blog/.
    {"id":"stashbox-radio-1","title":"Social Factory YouTube","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Social%20Factory%20YouTube.png","date":"2026-08-09","added":"2026-12-22","summary":"A Stashbox Radio one-sheet focused on the Social Factory workflow for YouTube content creation and publishing."},
    {"id":"stashbox-radio-2","title":"Social Factory Process","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Social%20Factory-process.png","date":"2026-08-09","added":"2026-12-22","summary":"A visual one-sheet explaining the Stashbox Radio Social Factory process from content selection through finished social output."},
    {"id":"stashbox-radio-3","title":"Stashbox Radio One-Sheet · July 2026 · 1","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20%281%29.png","date":"2026-08-09","added":"2026-12-22","summary":"A July 2026 Stashbox Radio platform one-sheet covering the ecosystem, capabilities and current product direction."},
    {"id":"stashbox-radio-4","title":"Stashbox Radio One-Sheet · July 2026 · 3","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20%283%29.png","date":"2026-08-09","added":"2026-12-22","summary":"A July 2026 Stashbox Radio one-sheet documenting the growing radio, visual, audience and commerce platform."},
    {"id":"stashbox-radio-5","title":"Stashbox Radio One-Sheet · July 2026 · 4","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20%284%29.png","date":"2026-08-09","added":"2026-12-22","summary":"A July 2026 platform explainer highlighting Stashbox Radio features, workflows and ecosystem value."},
    {"id":"stashbox-radio-6","title":"Stashbox Radio One-Sheet · July 2026 · 5","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20%285%29.png","date":"2026-08-09","added":"2026-12-22","summary":"A July 2026 Stashbox Radio visual summary of platform capabilities and connected content operations."},
    {"id":"stashbox-radio-7","title":"Stashbox Radio One-Sheet · July 2026 · 6","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20%286%29.png","date":"2026-08-09","added":"2026-12-22","summary":"A July 2026 Stashbox Radio one-sheet presenting the platform ecosystem and its connected media capabilities."},
    {"id":"stashbox-radio-8","title":"Stashbox Radio One-Sheet · July 2026 · Addendum","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox%20Radio%20-%20OneSheet-July2026%20--%20add%20.png","date":"2026-08-09","added":"2026-12-22","summary":"An additional July 2026 Stashbox Radio one-sheet expanding the platform story and feature set."},
    {"id":"stashbox-radio-9","title":"How to Use the Stashbox Custom GPT","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox_Custom_GPT_How_To_Use_One_Sheet.png","date":"2026-08-09","added":"2026-12-22","summary":"A practical one-sheet explaining how to use the Stashbox Custom GPT as an interface to the Stashbox Radio ecosystem."},
    {"id":"stashbox-radio-10","title":"One Song. Six Professional Profile Image Styles","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/STASHBOX_Six_Profile_Image_Styles_Client_Explainer_page_1.jpg","date":"2026-08-09","added":"2026-12-22","summary":"A client value explainer showing how one song graphic becomes six purpose-built profile image formats for major screens, feeds, players and campaigns."},
    {"id":"stashbox-radio-11","title":"Stashbox Social Factory: Build & Launch a Campaign","collection":["stashbox-radio"],"image":"https://stashbox.com/radio/onesheets/Stashbox_Social_Factory_Campaign_Instructions_One_Sheet_page_1.jpg","date":"2026-08-09","added":"2026-12-22","summary":"A six-step Social Factory guide from building a campaign and creating draft jobs through rendering, review, approval and YouTube publishing or scheduling."},

    // Elettro MultiCam
    { id: "multicam-connect-cameras", title: "Connect Phones and GoPro Cameras", collection: ["multicam"], section: "how-to", tall: true,
      image: "/blog/multicam/sheets/connect-phones-and-gopros.jpg", thumb: "/blog/multicam/sheets/connect-phones-and-gopros-thumb.jpg", pdf: "/blog/multicam/sheets/connect-phones-and-gopros.pdf",
      date: "2026-12-25", added: "2026-12-25", summary: "Connect phones and GoPros, turn them all on and off from one screen, and let the phones upload their clips by themselves." },
    { id: "multicam-overview", title: "MultiCam Overview", collection: ["multicam"],
      image: "/multicam/sheets/multicam-overview.jpg", pdf: "/multicam/sheets/elettro-multicam-multicam-overview.pdf",
      date: "2026-11-02", added: "2026-12-20", summary: "What Elettro MultiCam is and why every phone in the room becomes a camera." },
    { id: "multicam-how-it-works", title: "How MultiCam Works", collection: ["multicam"],
      image: "/multicam/sheets/how-it-works.jpg", pdf: "/multicam/sheets/elettro-multicam-how-it-works.pdf",
      date: "2026-11-02", added: "2026-12-20", summary: "The capture, sync and edit flow, step by step." },
    { id: "multicam-live-shows", title: "MultiCam for Live Shows", collection: ["multicam"],
      image: "/multicam/sheets/live-shows.jpg", pdf: "/multicam/sheets/elettro-multicam-live-shows.pdf",
      date: "2026-11-02", added: "2026-12-20", summary: "Concerts and events filmed from the crowd's own phones." },
    { id: "multicam-race-teams", title: "MultiCam for Race Teams and Charity Runs", collection: ["multicam", "niches"],
      image: "/multicam/sheets/race-teams.jpg", pdf: "/multicam/sheets/elettro-multicam-race-teams.pdf",
      date: "2026-11-02", added: "2026-12-20", summary: "100 phones on the course, one team story for marathons and charity runs." },
    { id: "multicam-live-build", title: "MultiCam Live Build", collection: ["multicam"],
      image: "/multicam/sheets/live-build.jpg", pdf: "/multicam/sheets/elettro-multicam-live-build.pdf",
      date: "2026-11-02", added: "2026-12-20", summary: "What a live MultiCam build looks like on the day." },

    // Elettro AR
    { id: "ar-competitive-landscape", title: "AR Competitive Landscape", collection: ["ar"],
      image: "/mall/ar/room/img/ar-01.jpg", date: "2026-10-15", added: "2026-12-20",
      summary: "Where Elettro AR sits against other augmented reality options." },
    { id: "ar-premium-visual-standard", title: "Premium Visual Standard System", collection: ["ar"],
      image: "/mall/ar/room/img/ar-02.jpg", date: "2026-10-15", added: "2026-12-20",
      summary: "The visual quality bar for every Elettro AR experience." },

    // Elettro OS
    { id: "os-social-publishing-system", title: "Social Publishing System", collection: ["os"], image: "/mall/social/room/img/os-01.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The Elettro OS social publishing system at a glance." },
    { id: "os-2000-post-race", title: "The 2,000 Post Race", collection: ["os"], image: "/mall/social/room/img/os-02.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Why publishing volume wins, and how Elettro OS gets there." },
    { id: "os-social-momentum", title: "Social Media Momentum", collection: ["os"], image: "/mall/social/room/img/os-04.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Building momentum with consistent automated posting." },
    { id: "os-brand-everywhere", title: "Your Brand Everywhere", collection: ["os"], image: "/mall/social/room/img/os-05.jpg", date: "2026-10-01", added: "2026-12-20", summary: "One brand, published across every channel." },
    { id: "os-automated-content", title: "Automated Social Content", collection: ["os"], image: "/mall/social/room/img/os-06.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Content produced and scheduled without the busywork." },
    { id: "os-always-on-growth", title: "Always On Brand Growth", collection: ["os"], image: "/mall/social/room/img/os-07.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Growth that keeps running while you run the business." },
    { id: "os-content-consistency", title: "Content Into Consistency", collection: ["os"], image: "/mall/social/room/img/os-08.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Turning raw content into a steady publishing rhythm." },
    { id: "os-growth-autopilot", title: "Social Media Growth on Autopilot", collection: ["os"], image: "/mall/social/room/img/os-09.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Hands-off social growth with Elettro OS." },
    { id: "os-stashbox-live", title: "Social Publishing: Stashbox Live", collection: ["os"], image: "/mall/social/room/img/os-10.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Elettro OS publishing in action for Stashbox Live." },
    { id: "os-luxury-automation", title: "Luxury Social Media Automation", collection: ["os"], image: "/mall/social/room/img/os-11.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Automation tuned for premium and luxury brands." },
    { id: "os-publishing-recipe", title: "Autonomous Publishing Recipe", collection: ["os"], image: "/mall/social/room/img/os-12.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The ingredients of autonomous publishing." },
    { id: "os-marketing-intelligence", title: "Marketing Intelligence Poster", collection: ["os"], image: "/mall/social/room/img/os-13.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The data and intelligence layer behind Elettro OS." },
    { id: "os-content-system", title: "Content System Infographic", collection: ["os"], image: "/mall/social/room/img/os-14.jpg", date: "2026-10-01", added: "2026-12-20", summary: "How the Elettro content system fits together." },
    { id: "os-smarter-onesheet", title: "Elettro Smarter One-Sheet", collection: ["os"], image: "/mall/social/room/img/os-15.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Working smarter with Elettro OS." },
    { id: "os-hotels", title: "Elettro for Hotels", collection: ["os", "niches"], image: "/mall/social/room/img/os-16.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Social publishing and guest marketing for hotels." },
    { id: "os-restaurants", title: "Elettro for Restaurants", collection: ["os", "niches"], image: "/mall/social/room/img/os-17.jpg", date: "2026-10-01", added: "2026-12-20", summary: "Always-on social content for restaurants." },
    { id: "os-social-engine", title: "Social Engine", collection: ["os"], image: "/mall/social/room/img/os-18.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The Elettro OS social engine module." },
    { id: "os-neon-dashboard", title: "Neon Tropical Social Dashboard", collection: ["os"], image: "/mall/social/room/img/os-19.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The social dashboard, neon tropical edition." },
    { id: "os-stashbox-dashboard", title: "Stashbox Tropical Social Dashboard", collection: ["os"], image: "/mall/social/room/img/os-20.jpg", date: "2026-10-01", added: "2026-12-20", summary: "The Stashbox social media dashboard." }
  ],

  QA: {
    id: "qa", name: "QA Test Sheets", color: "#ff9f43",
    tagline: "Every test checklist, stacked by project. Newest build on top.",
    PROJECTS: [
      { id: "multicam", name: "Elettro MultiCam", color: "#81ecff" }
    ],
    SHEETS: [
      { id: "qa-multicam-47-50", title: "Builds 47 to 50", project: "multicam", image: "/blog/qa/sheets/multicam/builds-47-50.jpg", thumb: "/blog/qa/sheets/multicam/builds-47-50-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-47-50.pdf", date: "2026-12-25", summary: "24 left to test: Party View, cheers, holiday AR, the Smart Remote and GoPros." },
      { id: "qa-multicam-41-44", title: "Builds 41 to 44", project: "multicam", image: "/blog/qa/sheets/multicam/builds-41-44.jpg", thumb: "/blog/qa/sheets/multicam/builds-41-44-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-41-44.pdf", date: "2026-12-21", summary: "33 checks, luxury edition." },
      { id: "qa-multicam-38-40", title: "Builds 38 to 40", project: "multicam", image: "/blog/qa/sheets/multicam/builds-38-40.jpg", thumb: "/blog/qa/sheets/multicam/builds-38-40-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-38-40.pdf", date: "2026-12-20", summary: "15 checks, reggae edition." },
      { id: "qa-multicam-37-39", title: "Builds 37 to 39", project: "multicam", image: "/blog/qa/sheets/multicam/builds-37-39.jpg", thumb: "/blog/qa/sheets/multicam/builds-37-39-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-37-39.pdf", date: "2026-12-19", summary: "14 checks, Dali edition." },
      { id: "qa-multicam-37-38", title: "Builds 37 + 38", project: "multicam", image: "/blog/qa/sheets/multicam/builds-37-38.jpg", thumb: "/blog/qa/sheets/multicam/builds-37-38-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-37-38.pdf", date: "2026-12-19", summary: "12 checks, neon punk edition." },
      { id: "qa-multicam-36", title: "Build 36", project: "multicam", image: "/blog/qa/sheets/multicam/build-36.jpg", thumb: "/blog/qa/sheets/multicam/build-36-thumb.jpg", pdf: "/blog/qa/sheets/multicam/build-36.pdf", date: "2026-12-19", summary: "Good Vibrations test trip." },
      { id: "qa-multicam-32-33", title: "Builds 32 + 33", project: "multicam", image: "/blog/qa/sheets/multicam/builds-32-33.jpg", thumb: "/blog/qa/sheets/multicam/builds-32-33-thumb.jpg", pdf: "/blog/qa/sheets/multicam/builds-32-33.pdf", date: "2026-12-17", summary: "12 checks." }
    ]
  }
};
