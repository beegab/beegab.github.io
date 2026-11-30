/* ============================================================
   EDIT THIS FILE TO GROW YOUR GARDEN
   ------------------------------------------------------------
   Every entry in PROJECTS becomes a flower in the garden.

   id          – short unique name, used in the page URL (no spaces)
   title       – shown in the tooltip and on the project page
   blurb       – one short line for the hover tooltip
   description – longer text for the project page
                 (separate paragraphs with a blank line)
   tags        – little labels shown on the project page
   status      – e.g. "idea", "sketching", "in progress", "done"
   flower      – daisy | tulip | lily | rose | star | sunflower
   color       – glyph tint: pink | lilac | butter | peach | sky | coral | mint | snow
   images      – optional list of { src, alt, caption } (put files in /images)
   gallery     – optional: "phones" lays tall phone screenshots four across
   link        – optional external link (App Store, Instagram, itch.io, etc.)
   linkLabel   – optional text for that link's button
   links       – optional list of extra buttons: { label, href }
                 (e.g. PDFs in /files); they open in a new tab
   wip         – true for a placeholder: shows "Work in progress" only
   kind        – optional label for what the project is, e.g. "Digital art exploration"
   teaser      – optional one-line concept, shown even when the page is locked
   locked      – true to put the page behind the worksite password
                 (see js/worksite.js; a friendly gate, not real security)
   photos      – folder of a photo set listed in js/photos.js: shows a
                 sortable photo wall
   demo        – optional { title, text }: with a link, shows a big
                 "play the demo" panel instead of image frames
   page        – optional: send the flower somewhere else entirely
                 instead of the built-in project page (outside
                 websites open in a new tab)
   ============================================================ */

window.SITE = {
  name: "Brianna Gabaldon",
  alias: "beegab",
  role: "Portfolio",
  tagline: "Ideas and works in progress. Click on a flower to explore a project.",

  // Flower hover effects. A list rotates through those effects flower by flower.
  // Available: ripple, bloom, decode, rain, scatter, wind, glitch, pulse, spin,
  // repel, sparkle, melt, and signal (decode + glitch + sparkle combined).
  // Use one name (e.g. "glitch") for every flower, or "mixed" to cycle through
  // all of them with the effect named in each tooltip.
  hoverEffect: ["decode", "glitch", "sparkle", "signal"],

  // About page (about.html). One string per paragraph.
  about: [
    "I've always loved the place where technology meets people: technology not as the point, but as a tool for how we live, connect and look after one another.",
    "That thread runs through everything I do. It started with a B.S. in computer science at Virginia Tech, carried into an M.S. in Global Security, Conflict and Cybercrime at NYU, and keeps pulling me toward new intersections. Public interest technology and cybersecurity are my specialties. My NYU thesis, which earned distinction, looked at how cybersecurity frameworks built for big companies leave small New York businesses behind.",
    "Beyond that, I'm simply a lover of technology: experimenting with it, building with it and learning from it.",
    "You'll also find me at the McCarren Demonstration Garden, Free Food Harlem and the East Williamsburg Cinema Club, or writing on Substack.",
  ],
  // Links shown on the About page: { label, href }
  links: [
    { label: "Substack", href: "https://substack.com/@beegabaldon" },
    { label: "Stamped on the App Store", href: "https://apps.apple.com/us/app/stamped-a-passport-for-life/id6779494313" },
    { label: "Q+U", href: "https://qplusu.com" },
  ],
};

window.PROJECTS = [
  {
    id: "stamped",
    title: "Stamped: A Passport for Life",
    blurb: "A digital passport for shows, films, books, meals and everything you do.",
    description: [
      "Living in New York, I found myself up to so much: shows, films, dinners, readings, classes, long walks across the city. I wanted a way to log all of it, to remember what I'd done and keep track of what I wanted to do next, and nothing held all of it in one place.",
      "So I built Stamped, a multi-dimensional app for our multi-dimensional lives. Every experience becomes a stamp in a personal passport: shows, films, books, albums, games, meals, or anything else, like a hike or a class. Each stamp holds the date, the place and who you were with.",
      "Plans live next to memories. Stamped, Up Next and Interested sit side by side, so the concert you're going to, the book you want to read and the class you'd like to take are all in one place.",
      "It's social without being loud. You can tag friends whether or not they use the app, follow people who share your interests, plan things together, and choose exactly what each follower can see.",
      "Also inside: a wall of all your stamps, Top Picks, a Collection for owned vinyl and Blu-rays, and a calendar view of your year.",
    ],
    tags: ["iOS app", "design", "development", "lifestyle"],
    status: "live on the App Store",
    flower: "rose",
    color: "peach",
    gallery: "phones", // tall phone screenshots sit four across
    images: [
      { src: "images/stamped-01-stamp.jpg", alt: "Stamped screen for a single stamp: a Phoebe Bridgers concert at the Hollywood Bowl, with who you went with and photos.", caption: "A stamp" },
      { src: "images/stamped-02-all-stamps.jpg", alt: "Stamped's All stamps wall, with Top Picks and a grid of stamps for films, books, albums and events.", caption: "All your stamps" },
      { src: "images/stamped-03-recap.jpg", alt: "Stamped's Week in Review recap card showing six stamps from the past week, ready to share.", caption: "Week in Review" },
      { src: "images/stamped-04-profile.jpg", alt: "A Stamped profile with stamp count, your people, and a Week in Review summary.", caption: "Profile" },
    ],
    link: "https://apps.apple.com/us/app/stamped-a-passport-for-life/id6779494313",
    linkLabel: "Get it on the App Store →",
  },
  {
    id: "q-plus-u",
    title: "Q+U",
    blurb: "A post-quantum security startup I co-founded: getting businesses ready for the quantum era.",
    description:
      "Q+U helps organizations find encryption that quantum computers will break, then plans each migration by business, legal and technical risk. It began by winning the Harmoniqs Quantum Hackathon.",
    tags: ["startup", "quantum", "cybersecurity"],
    status: "co-founder",
    flower: "star",
    color: "sky",
    page: "https://qplusu.com", // opens the Q+U site in a new tab
  },
  {
    id: "human-architecture-of-cyber-risk",
    title: "The Human Architecture of Cyber Risk",
    blurb: "My M.S. thesis on how micro-businesses really stay secure, and why our frameworks miss it.",
    description: [
      "Sixty percent of breaches involve a human element. Every cybersecurity report names that number, and almost none of them solve for it. My thesis asks what that looks like for the smallest businesses: two people, a handful of apps, and no IT department.",
      "Micro-businesses run on relational, conversational logic. Security knowledge doesn't live in written policies; it lives in texts, forwarded emails and the shared instinct of people who work side by side. Frameworks built for 20,000-person institutions are good at one-time setup (turn on MFA, patch the laptops) but miss the daily practice: noticing that an email looks off, knowing when to pause and ask.",
      "I studied this through a case study of KinKa Plant Shop, a two-person retail business in New York City, applying Functional Mission Analysis–Cyber to the whole operation, alongside network analysis, text analysis and clustering of more than 10,000 incidents in the Verizon community breach database. Micro-business sectors sit on the edges of the threat landscape, speak a different vocabulary of risk (cards, payments and skimming, not exploited vulnerabilities) and are targets of opportunity rather than choice.",
      "The evidence points to three shifts: redesign frameworks around the actual incident profile, redesign training around conversational knowledge sharing, and deliver it through locally trusted intermediaries. Designing cyber resilience for micro-businesses begins by meeting them where they actually live: in conversation, in trust, and in the cadence of two people who run a business together.",
    ],
    tags: ["research", "cybersecurity", "public interest tech", "NYU"],
    status: "M.S. thesis · with distinction",
    flower: "tulip",
    color: "peach",
    images: [
      { src: "images/human-architecture-poster.png", alt: "Research poster for The Human Architecture of Cyber Risk, summarizing the problem, reframe, KinKa Plant Shop case study, findings and policy implications.", caption: "Research poster, April 2026" },
    ],
    links: [
      { label: "Read the thesis (PDF)", href: "files/human-architecture-of-cyber-risk-thesis.pdf" },
      { label: "Poster (PDF)", href: "files/human-architecture-of-cyber-risk-poster.pdf" },
    ],
  },
  {
    id: "opt-out",
    locked: true, // behind the worksite password
    kind: "Digital art exploration · data installation",
    teaser: "An installation that puts a real price tag on disappearing from data brokers, and asks who can afford their own privacy.",
    title: "Opt Out",
    blurb: "Real data broker profiles of real people, and the never-ending price of making them disappear.",
    description: [
      "Opt Out is a companion to Opt In. Where Opt In asks what people will give up to be seen, this piece asks what it costs to disappear, and who can afford to.",
      "To land, it has to be real. The profiles come from consenting volunteers, and from my own data. Data brokers already hold a startling amount: every address you've lived at, your phone numbers, your relatives and who they're connected to. In California alone, 581 data brokers are registered with the state. The wall rebuilds each volunteer's people-search profile in ones and zeros, past homes as a trail across a map, phone numbers stacking up, family as a constellation, and names the sites it came from: Spokeo, Whitepages, BeenVerified, Intelius, TruePeopleSearch, FastPeopleSearch, Radaris, CheckPeople, PublicDataUSA.",
      "Next to each profile, a receipt prints, and it never stops printing. Getting off a data broker isn't a one-time purchase. Brokers resell records to each other and keep refreshing from public records, so listings you remove come back, and new sites appear that never had your opt-out at all. That's why removal services are subscriptions: they re-scan and re-remove on a loop. DeleteMe charges $129 a year for one person, Incogni about $8 a month, Kanary $250 a year. Over five years that's $645 for DeleteMe and $1,250 for Kanary, and the protection stops the moment you stop paying.",
      "The cheaper route costs time, again and again. In a 2024 Consumer Reports study, manual opt-outs actually beat the paid services at first: about 70% of listings were gone within a week, while the services removed anywhere from 0% to 59%. But they don't stay gone. Every few months you search yourself again and start over: a form, a confirmation email and a wait for every single site, and the hours never add up to done.",
      "Even the best public fix is built around the repeat. California's free DROP platform sends one deletion request to every registered broker, and brokers have to keep checking and deleting every 45 days, because everyone knows the data comes back. But it only covers people who live in California.",
      "The piece ends with something to take home. At a kiosk, each visitor can print their own receipt: what it costs to rent your privacy back, year by year, what the manual route asks of your time, and when you'll need to do it all again. At the bottom is a QR code that leads to a guide: how to search yourself on the sites that sell you, how to opt out of each one, and where to find free help like California's DROP.",
      "People who have to be public, for their work or their safety, are the easiest to find and the hardest to erase, while people with capital can pay the subscription forever. The public price of privacy isn't a price at all. It's rent.",
    ],
    tags: ["data brokers", "privacy", "installation", "inequality", "data"],
    status: "idea",
    flower: "tulip",
    color: "lilac",
    images: [
      { src: "images/opt-out-01-mirror.svg?v=2", alt: "Sketch styled like an old hacker-movie terminal in glowing green: a targeting reticle over a silhouette, a radar tracing six past addresses, listed phone numbers, a network of known associates, a download bar at 100%, the people-search sites as sources, and a TOP SECRET stamp crossed out and replaced with public.", caption: "01 · The mirror: spy gear for everyday information" },
      { src: "images/opt-out-02-receipt.svg", alt: "Sketch of a receipt titled Privacy, Rented, listing yearly removal-service prices and five-year totals, then manual opt-out checklists that keep repeating as listings reappear.", caption: "02 · The receipt: it never stops printing" },
      { src: "images/opt-out-03-takeaway.svg", alt: "Sketch of a kiosk printing a take-home receipt titled The Price of Being Found, listing removal-service prices and the manual opt-out routine, with a QR code at the bottom to search yourself and learn how to opt out.", caption: "03 · The takeaway: a receipt to print and keep" },
    ],
    links: [
      { label: "California data broker registry", href: "https://cppa.ca.gov/data_broker_registry" },
      { label: "Consumer Reports removal study", href: "https://innovation.consumerreports.org/new-report-data-defense-evaluating-people-search-site-removal-services/" },
      { label: "California DROP", href: "https://cppa.ca.gov/data_brokers" },
      { label: "Why data reappears (Privacy Guides)", href: "https://www.privacyguides.org/en/data-broker-removals/" },
    ],
  },
  {
    id: "opt-in",
    locked: true, // behind the worksite password
    kind: "Digital art exploration · AR installation",
    teaser: "An augmented reality installation about the trade between being seen and staying private: will people give up their data for visibility?",
    title: "Opt In",
    blurb: "An AR art installation that asks: will people trade their data to be seen?",
    description: [
      "Opt In is my first digital art project: an augmented reality installation about the trade between visibility and privacy.",
      "At an art exhibit, you almost want people to know who you are and what you do. So visitors can choose to opt in. Through an AR headset, facial recognition overlays each person who opted in with their name and what they do, so you can see who is who as you move through the room. The question underneath is simple: will people sacrifice their data for visibility?",
      "A live feed on a screen in the space tracks the answer in real time, showing what percentage of the people who attended chose to opt in.",
      "Then the piece flips. Everyone becomes a multicolored, hand-drawn figure, with no faces and no names. Visitors can share a secret, and it appears anonymously with a count of how many people are holding it. Unlike the overlay, which follows real people as they move, nothing here is tied to anyone: the figures are drawings, not tracked bodies, so a secret can never be traced back to a person.",
      "The installation moves back and forth between the two states: being known and being honest, identity and anonymity.",
    ],
    tags: ["AR", "installation", "privacy", "facial recognition", "data"],
    status: "idea",
    flower: "daisy",
    color: "pink",
    images: [
      { src: "images/opt-in-01-overlay.svg", alt: "Sketch of the headset view: three visitors who opted in are framed with name tags showing their name and what they do, while two private visitors appear as faint dashed outlines.", caption: "01 · The overlay: who chose to be seen" },
      { src: "images/opt-in-02-live-feed.svg", alt: "Sketch of a screen in the gallery reading 62% of tonight's visitors opted in, above a row of ones and zeros, one per visitor, with people watching from below.", caption: "02 · The live feed: the room's answer in real time" },
      { src: "images/opt-in-03-flip.svg?v=3", alt: "Sketch of the flipped view: anonymous secrets such as I'm starting over hang by dotted strings from a row of colored-in, faceless drawn figures, each secret with a tally of how many people hold it.", caption: "03 · The flip: secrets held by drawings, not people" },
    ],
  },
  {
    id: "dark-patterns",
    locked: true, // behind the worksite password
    kind: "Digital art exploration · interactive web piece",
    teaser: "A playable gallery of the design tricks apps use to steer you, where every level is a trap you try to escape.",
    title: "Dark Patterns",
    blurb: "An interactive gallery of the design tricks that steer you. Try to escape each one.",
    description: [
      "Dark patterns are the design tricks that nudge us into choices we didn't mean to make: the cancel button that's impossible to find, the cookie banner where \"Accept all\" glows and \"Reject\" hides, the countdown timer that resets when you refresh. They aren't accidents. In a 2024 review of 642 subscription websites and apps by consumer protection authorities in 26 countries, nearly 76% used at least one possible dark pattern, and nearly 67% used more than one.",
      "This piece turns them into a game. Each level is a simple task with a trap built in, drawn from the patterns researchers have named and catalogued. Cancel a subscription and get lost in a maze of screens (hard to cancel). Decline cookies when the right button barely looks like a button (visual interference). Check out and find something you never chose already in your cart (sneaking), or a fee that appears on the last step (hidden costs). Say no and be told \"No thanks, I don't like saving money\" (confirmshaming). Race a timer that isn't real (fake urgency) for the \"last 2 in stock\" (fake scarcity). Untick a box that was checked for you (preselection), then read a double negative twice to understand what you're agreeing to (trick wording).",
      "A scoreboard keeps count of your time, your clicks and how many times you were tricked. After each level the interface flips, and the trick is shown in X-ray: the pattern's name, how it works on your attention, and where it's been documented.",
      "At the end you get a receipt of everything you almost agreed to. The point is to make the invisible visible: once you can name a pattern, you start seeing it everywhere, and it loses some of its power over you.",
      "The first five levels are playable now: a cookie banner, a pop-up offer, a checkout, a settings page and a subscription you have to cancel.",
    ],
    tags: ["interactive", "UX", "dark patterns", "consumer protection", "web"],
    status: "playable demo",
    flower: "sunflower",
    color: "coral",
    link: "dark-patterns.html",
    linkLabel: "Play the demo →",
    demo: { title: "Try to escape", text: "5 levels · about 3 minutes · works on your phone" },
    links: [
      { label: "Catalog of dark patterns (deceptive.design)", href: "https://www.deceptive.design/types" },
      { label: "FTC report: Bringing Dark Patterns to Light", href: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
      { label: "2024 review of 642 sites and apps (FTC)", href: "https://www.ftc.gov/news-events/news/press-releases/2024/07/ftc-icpen-gpen-announce-results-review-use-dark-patterns-affecting-subscription-services-privacy" },
    ],
  },
  {
    id: "substack",
    title: "Substack",
    blurb: "My writing on where tech, society and ethics meet, with a focus on public interest technology.",
    description: [],
    tags: ["writing", "public interest tech", "cybersecurity"],
    flower: "tulip",
    color: "mint",
    page: "https://substack.com/@beegabaldon", // opens Substack in a new tab
  },
  {
    id: "pixel-pond",
    locked: true, // behind the worksite password
    title: "Pixel Pond",
    blurb: "Work in progress.",
    description: [],
    tags: [],
    wip: true, // no images or sketch frames yet
    flower: "daisy",
    color: "butter",
  },
  {
    id: "face-value",
    locked: true, // behind the worksite password
    kind: "Digital art exploration · interactive light installation",
    teaser: "A projected aura that blooms from your silhouette and glows with the mood a machine thinks you're in, learned from everyone who stood there before you.",
    title: "Face Value",
    blurb: "A projected aura that glows with the mood a machine thinks you're in.",
    description: [
      "Face Value started while I was recreating the feel of immersive light installations at home, with a projector and custom software. The more I played with it, the more the soft, glowing fields of color started to look like aura readings.",
      "So the piece reads you. Step in front of the projector and a camera finds your outline. An aura blooms outward from your body and moves with you, and its color is the machine's read of your mood, taken from your face and your body language.",
      "The twist is where that read comes from. Every few seconds the aura flips between two machines reading the same moment. One was trained by the internet: faces scraped from the web and, more and more, its own guesses fed back to it. It answers in one hard, confident color. The other was trained only by the people in the room, who tell it on the way out how they actually felt. Its colors are softer and less sure, and they drift as the crowd changes.",
      "Over a show, the internet's machine grows more certain without getting any more right, while the room's machine learns how much people disagree. The moments when the two read you differently are the piece.",
      "Machine guesses about emotion are unreliable and biased, and they're often presented as fact. Face Value takes both machines at their word, so you can see how much of any reading is guesswork borrowed from strangers. No faces are saved, only the colors they taught it.",
    ],
    images: [
      { src: "images/face-value-01-aura.svg", alt: "Sketch of a dark room with a projector and depth camera. A visitor's silhouette glows with a soft lilac, rose and amber aura that starts at their outline, beside a reading panel that says calm, confidence 61%, a guess learned from 213 others.", caption: "01 · The aura: your outline, lit by a machine's guess" },
      { src: "images/face-value-02-read.svg", alt: "Sketch of a face drawn as an outline with 22 landmark dots and the note no name, no memory of you. Bars show the machine's guess: calm 61%, happy 22%, tired 9%, sad 5%, annoyed 3%. Below, a row of tiny figures stands for the 213 visitors who taught it.", caption: "02 · The read: points, guesses and a confidence score" },
      { src: "images/face-value-03-drift.svg", alt: "Sketch of the same silhouette on day 1, day 7 and day 14 of a show, glowing butter, amber and then lilac as the visitor count grows, with readings of happy 74%, happy 51% and unsure 38%.", caption: "03 · The drift: same smile, three different readings" },
      { src: "images/face-value-04-flip.svg", alt: "Sketch of the same silhouette read two ways side by side. On the left, trained by the internet, a hard-edged, glitching butter-yellow aura says happy 92%. On the right, trained by the people here, a soft blend of lilac, rose and amber says happy? 41%, tired 30%. Between them, a switch flips every few seconds.", caption: "04 · The flip: same face, two teachers" },
    ],
    tags: ["light", "projection", "AI", "emotion recognition", "installation"],
    status: "idea",
    flower: "lily",
    color: "coral",
  },
  {
    id: "photography",
    title: "Photos",
    blurb: "My favorite photos I have taken over the years.",
    description: [],
    tags: ["photography"],
    photos: "images/photography", // gallery from js/photos.js (made from my Photos album)
    flower: "lily",
    color: "mint",
  },
  {
    id: "apiary",
    locked: true, // behind the worksite password
    kind: "Venture concept · collective maker studio",
    teaser: "A hive of makers, designed from a female founder's perspective: pegboard desks to share with a desk mate, benches by the hour, tools you borrow like library books, and shops for every kind of making.",
    title: "Apiary",
    blurb: "A collective maker studio: desks to keep, benches to borrow, tools to share.",
    description: [
      "Apiary started because I couldn't find a place to make things. I work across a lot of mediums, and the maker spaces I found felt built for someone else: cold, loud, and not somewhere I'd want to spend a day. Apiary is a hive of makers, designed from a female founder's perspective, with warm wood, good light and room to leave a project out. It's meant for every kind of maker, whether you sew, paint, build, solder, print or do all of it.",
      "Resident studios rent by the month. Each pod is two long bracket-shaped desks facing a shared worktable, and each bracket is shared by two desk mates under one long pegboard wall, with shelves, drawers and tools within reach. A light strip set into the desk marks the seam between the two halves, so everyone knows where their space ends. When one half is empty, or both desk mates agree, the whole bracket becomes one extra-long bench. Single desks fill in wherever the room allows.",
      "For shorter visits, session benches rent by the hour or the day. A bench that's free glows green, so you can spot an open one from the door instead of wandering around looking. Around them are shops for every kind of work: a woodshop behind glass to keep dust and noise in, with a table saw, miter saw, bandsaw, drill press and workbench; a textiles corner with sewing machines, a serger, a dress form and a cutting table; an art studio with easels and a wet sink; and a machine lab with 3D printers, a laser cutter, a vinyl cutter, a heat press, an electronics bench and a pattern-drafting table with an overhead projector.",
      "Tools aren't rented one by one. With a tool library pass, you check them out and back in like library books, from hand tools and glue guns to big items like easels, tripods, saws and sewing machines. Every tool hangs over its own outline, so it's easy to see what's out. Member lockers and project shelves by the entry mean you don't have to haul things back and forth.",
      "Memberships come in two parts, so nobody pays for things they won't use. First you pick your space: a resident desk (your half of a bracket), a single desk, or a session bench by the hour or day. Then you add only what you need: a tool library pass, a shop pass for the woodshop, textiles and art studio after a sign-off, machine time by the hour, or all access bundled together. If you bring your own tools, you just rent the space. Residents add things monthly, and session members can add them by the visit.",
      "Every rented station comes with a small remote. When you leave, you park your station: a camera turns on that only sees your half of the desk and never crosses the seam, so you can leave your things out and know they're safe. When you come back and unpark, the camera covers its own lens, so you're never being watched while you work.",
      "Apiary is community-forward, and that shows up on the calendar. The hardest part of a hobby is getting started, so once a month Try Something New Tuesday is a beginner session in something you've never done, with tools and materials included. Reset Day is a monthly excuse to do the chores: clean your station, swap out your tools, re-hang your pegboard. Members can pitch teach-ins about what they're working on, and Tiny Talks are five-minute talks and show-and-tells for works in progress. None of it is required. It's there for when you need a reason, and so people feel empowered to share what they're making.",
      "How it runs: the tool library is staffed by studio techs who also know every machine in the building. Checking out a tool comes with a quick lesson if you want one, and the machine lab and woodshop open up after a short sign-off training with a tech, taught so that no one feels behind. And there's a commons, with a kitchen table and a lounge, where people working on very different things actually meet. That's the part that turns rented desks into a collective.",
    ],
    images: [
      { src: "images/apiary-01-plan.svg?v=2", alt: "Floor plan sketch of the studio: two resident pods, each with two bracket-shaped desks for desk mates facing a shared worktable, a row of single desks, a staffed tool library with a big-item rack, the commons with a kitchen and lounge, an entry with member lockers, a machine lab, a woodshop behind glass, textiles and art corners, and six session benches, three glowing green because they're open.", caption: "01 · The floor plan: a shop for every kind of maker" },
      { src: "images/apiary-02-pod.svg?v=2", alt: "Top-down sketch of one pod. Two long bracket-shaped desks face a shared worktable. On the left bracket, a glowing seam divides your half from your desk mate's half, which is parked and outlined in red where its camera records. On the right bracket, one half is empty, so a long project stretches across the whole bench.", caption: "02 · The pod: a desk mate, not a cubicle" },
      { src: "images/apiary-03-desk.svg", alt: "Front view through a pod: two maple desks with pegboard walls, shelves with warm light strips and locking drawers, facing a long shared worktable in the middle. A park-mode camera sits on each shelf and a small remote sits on the desk.", caption: "03 · The desk: pegboard, shelf and drawers within reach" },
      { src: "images/apiary-04-park.svg", alt: "Two views of the same station. Unparked, while you're there, the camera's lens is covered. Parked, while you're away, the camera is on and records only your half of the desk, outlined in red. Between them, a remote with Park and Unpark buttons.", caption: "04 · Park mode: watched only while you're away" },
      { src: "images/apiary-05-library.svg", alt: "A pegboard wall of tools hung over their own outlines, with the drill and soldering iron checked out and tagged. Beside it, a big-item rack with easels, a circular saw, a tripod, a sewing machine and sawhorses. A studio tech stands at the check-out counter, where you tap your member card.", caption: "05 · The tool library: borrowed, not rented" },
      { src: "images/apiary-06-memberships.svg", alt: "A membership menu in two parts. Step one, pick your space: a resident desk, monthly; a single desk, monthly; or a session bench by the hour or day. Plus step two, add what you use: a tool library pass, a shop pass after a sign-off with a studio tech, machine time per use, or all access bundled. Every membership includes the commons, a locker to rent, park mode on monthly desks and green lights to find an open bench.", caption: "06 · Memberships: pay for the space, add the tools" },
      { src: "images/apiary-07-calendar.svg", alt: "A month on the Apiary calendar: Try Something New Tuesday on the first Tuesday, member-led teach-ins on the serger, block printing and building a first guitar pedal, sign-off sessions for the laser, 3D printers and woodshop, Tiny Talks on a Saturday, and Reset Day at the end of the month. A key explains each one, and a banner says nothing on the calendar is required.", caption: "07 · The calendar: a reason to start, a place to share" },
    ],
    tags: ["maker space", "community", "studio design", "woodworking", "textiles", "3D printing", "laser cutting", "venture"],
    status: "idea",
    flower: "rose", // same flower and spot as the placeholder it replaced
    color: "snow",
  },
];
