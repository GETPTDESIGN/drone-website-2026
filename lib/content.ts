export type Service = {
  slug: string;
  title: string;
  short: string;
  detail: string[];
  mediaFolder: string;
  image?: { src: string; alt: string; position?: string };
};

export const services: Service[] = [
  {
    slug: "construction-progress",
    title: "Construction progress",
    short:
      "Scheduled flights every two weeks or once a month, plus a finished photo when the project is complete.",
    detail: [
      "Your site is flown on a set schedule, every two weeks or once a month, from the same angles each time so progress is easy to compare.",
      "When construction wraps, a final shoot captures the finished project.",
      "Repeat flights cost less per visit than one-off shoots, and repeat flights near an airport are easier to get FAA approval for.",
    ],
    mediaFolder: "construction-progress",
    image: { src: "/drone/norterra-cropped.jpg", alt: "Aerial view of house framing and concrete pads under construction at Norterra" },
  },
  {
    slug: "property-exteriors",
    title: "Property and building exteriors",
    short:
      "Buildings, homes and commercial properties shown at their full size and in context.",
    detail: [
      "Aerial photos show the shape of a building, the site around it and how close it is to roads and neighborhoods, which a ground-level photo can't.",
      "I can pair the aerials with ground-level exterior and interior photos in the same visit.",
    ],
    mediaFolder: "property-exteriors",
    image: { src: "/drone/hotel-exterior.jpg", alt: "Aerial view of a hotel next to an apartment community" },
  },
  {
    slug: "hoa-communities",
    title: "HOA and residential communities",
    short:
      "Finished communities, amenities, common areas and community layouts from above.",
    detail: [
      "Overview photos of finished communities for builders, developers and HOA boards, including pools, parks, entrances and landscaping.",
    ],
    mediaFolder: "finished-communities",
    image: { src: "/drone/sundance-cropped.jpg", alt: "Aerial view of the Sundance clubhouse, pool and homes with mountains beyond" },
  },
  {
    slug: "businesses-and-signage",
    title: "Businesses and signage",
    short:
      "Storefronts, business locations and signage, including freeway signage campaigns.",
    detail: [
      "Stills and video of business locations and signs, including billboards and freeway signage.",
    ],
    mediaFolder: "businesses-and-signage",
    image: { src: "/portfolio/gateway-pavilions-sign-avondale.jpg", alt: "Gateway Pavilions shopping center pylon sign listing Harkins, Ross, DSW and Burlington in Avondale", position: "top" },
  },
  {
    slug: "land-and-lots",
    title: "Land and lots",
    short:
      "Clear overhead views of vacant land and lots before, during or after a project.",
    detail: [
      "Overhead and angled views of vacant land and lots. Useful for site planning, marketing land for sale and showing a lot's size and surroundings.",
    ],
    mediaFolder: "land-and-lots",
    image: { src: "/drone/graded-pad-mountains.jpg", alt: "Aerial view of a graded commercial lot with mountains on the horizon" },
  },
];

export const videoOffer =
  "Aerial video is available as short clips or a 1–2 minute edited video, delivered in 4K or 1080p.";


export const steps = [
  {
    title: "Tell me about the project.",
    body: "Send a short description, the address or location, and whether you need stills, video or both.",
  },
  {
    title: "We plan the shoot.",
    body: "I look up the location to make sure it can be flown and reply within 24 hours. We talk through what you need before I quote. If the site is near an airport, FAA approval can take up to two weeks.",
  },
  {
    title: "Flight day.",
    body: "I go out on my own and I'm usually on site 30 to 45 minutes. In summer I fly at sunrise. I text you when the site has been flown.",
  },
  {
    title: "Files delivered.",
    body: "Within two business days you get a download link with your high-resolution photos and video. Rush delivery is available.",
  },
];

export const deliverables = [
  { label: "Photos", value: "Usually 12 to 15 high-resolution images" },
  { label: "Video", value: "A 2-minute edited video or short clips" },
  { label: "Video format", value: "4K or 1080p" },
  { label: "Turnaround", value: "2 business days, rush available" },
  { label: "Delivery", value: "Downloadable zip file" },
  { label: "Retouching", value: "Basic retouching included, more on request" },
];

export const priceFactors = [
  "Stills, video or both",
  "The location, including airspace near airports",
  "Size of the property or site",
  "Travel outside the Phoenix metro",
  "Rush delivery",
  "Repeat flights, which lower the price per visit",
];

// Typical Phoenix-area market ranges (2026), compiled from other providers' published prices.
export const marketRanges = [
  { service: "Basic aerial photos of a property", min: 250, max: 500 },
  { service: "Commercial property shoot", min: 800, max: 1500 },
  { service: "Construction progress, per visit", min: 250, max: 600 },
];

export const safety = [
  {
    title: "Near airports",
    body: "I request FAA authorization, which can take up to two weeks. Repeat flights over time, like a monthly construction site, are easier to approve. Near an airport I fly only at the altitude the FAA approves.",
  },
  {
    title: "Summer heat",
    body: "I don't fly above 105°F. In summer I fly at sunrise, which also gives the best light.",
  },
  {
    title: "Wind",
    body: "I don't fly in winds over 20 mph. Wind is stronger at altitude, so I keep a safety margin.",
  },
  {
    title: "Weather",
    body: "If weather cancels a shoot, we reschedule as soon as possible at no charge. If the site needed FAA approval, I have been able to get it renewed within a week.",
  },
];

export const usage =
  "Photos and video can be used in your marketing and on social media. PT Design keeps the copyright. Usage rights depend on local or national use and are confirmed with your quote.";

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Are you a licensed drone pilot?",
    a: "Yes. I have been an FAA Part 107 certified remote pilot since April 2017, and I'm happy to show you my certificate.",
  },
  {
    q: "Are you insured?",
    a: "Yes. I carry drone liability insurance and can send a certificate of insurance (COI) for your project.",
  },
  {
    q: "What areas do you serve?",
    a: "The Phoenix metro and all of Maricopa County. I can travel to Tucson or Flagstaff, and to other states for multi-site campaigns such as freeway signage.",
  },
  {
    q: "What drone photography and video services do you offer?",
    a: "Construction progress, property and building exteriors, HOA and residential communities, businesses and signage, and land and lots. I work mainly with architects, builders and developers. I shoot both aerial photos and aerial video, and I can add ground-level architectural photography in the same visit.",
  },
  {
    q: "Do you offer construction progress photography?",
    a: "Yes. I fly construction sites every two weeks or once a month and photograph the finished project at the end. Repeat flights cost less per visit.",
  },
  {
    q: "How much does drone photography cost in Phoenix?",
    a: "Every project is quoted individually. Price depends on stills or video, the location and airspace, the size of the site, travel, rush delivery and whether flights repeat. For reference, typical Phoenix-area market prices in 2026 run about $250 to $500 for basic aerial photos of a property, $800 to $1,500 for a commercial property shoot, and $250 to $600 per visit for construction progress.",
  },
  {
    q: "What do you need from me for a quote?",
    a: "A short description of the project, the address or location, and the files you need: stills, video or both. I check the location's airspace and reply within 24 hours, then we talk before I send a quote.",
  },
  {
    q: "Can you fly near Phoenix Sky Harbor or other airports?",
    a: "Often, yes. I request FAA authorization, which can take up to two weeks, so plan ahead. Repeat flights such as a monthly construction site are easier to approve. Near an airport I fly only at the altitude the FAA approves.",
  },
  {
    q: "What do I receive, and how fast?",
    a: "Usually 12 to 15 high-resolution photos and an edited video of about 2 minutes in 4K or 1080p, delivered as a downloadable zip file within two business days. Rush delivery is available.",
  },
  {
    q: "Do I need to be there on shoot day?",
    a: "No. I work on my own and I'm usually on site 30 to 45 minutes. It's actually easier if you're not there. I text you when the site has been flown.",
  },
  {
    q: "What happens if the weather is bad?",
    a: "We reschedule as soon as possible, and there is no charge for weather cancellations. I don't fly in winds over 20 mph or temperatures over 105°F.",
  },
  {
    q: "When do you fly in the summer?",
    a: "At sunrise. Drones can't safely fly above 105°F, and early morning also gives the best light.",
  },
  {
    q: "Are the photos edited?",
    a: "Yes, every image gets basic retouching. More detailed retouching is available for an extra charge.",
  },
  {
    q: "Can I use the photos and video for marketing?",
    a: "Yes. You can use them in your marketing and on social media. I keep the copyright, and exact usage rights depend on local versus national use. We confirm them with your quote.",
  },
  {
    q: "Can you combine drone and ground-level photography?",
    a: "Yes. I'm an architectural photographer first, so I can photograph interiors, exteriors and construction stills on the same visit.",
  },
  {
    q: "What does a professional photographer bring to drone work?",
    a: "Composition. I've photographed architecture for more than 15 years, so I frame aerial shots the way I frame buildings: clean lines, good light and a cinematic eye, not just a high viewpoint.",
  },
  {
    q: "What drones do you use?",
    a: "A DJI Mavic 4 Pro and a DJI Air 3S.",
  },
  {
    q: "Is there anything you don't do?",
    a: "I don't do mapping, surveying or weddings.",
  },
];

export type Photo = { src: string; alt: string; caption: string; position?: string };

// Photos from instagram.com/thornagram for the "Why a photographer" section.
// With 9 photos the order maps to the mosaic in components/InstagramGrid.tsx.
export const instagramPhotos: { src: string; alt: string }[] = [
  { src: "/instagram/06-palm-tree.jpg", alt: "Black-and-white photo of palm trees in front of a grid facade" }, // large
  { src: "/instagram/01-spiral.jpg", alt: "Black-and-white photo of a spiral steel stair sculpture against the sky" }, // tall
  { src: "/instagram/03-glass-building.jpg", alt: "Black-and-white photo looking up at an angular glass and steel building" },
  { src: "/instagram/04-steel-canopy.jpg", alt: "Black-and-white photo of a steel canopy and balcony railings" },
  { src: "/instagram/02-freeway.jpg", alt: "Black-and-white photo of curving freeway overpasses" }, // wide
  { src: "/instagram/07-container-boxes.jpg", alt: "Black-and-white photo of a building with boxy window modules" },
  { src: "/instagram/05-fin-facade.jpg", alt: "Black-and-white photo of a building facade with tall vertical fins" }, // tall
  { src: "/instagram/08-stairs.jpg", alt: "Black-and-white photo of a steel staircase seen from below" },
  { src: "/instagram/09-stacked-containers.jpg", alt: "Black-and-white photo of a corrugated metal building with a canopy, like stacked containers" }, // wide
];

// Aerial projects in the Portfolio section. The first is shown wide.
export const dronePhotos: Photo[] = [
  { src: "/drone/road-overpass-construction.jpg", alt: "Aerial view of road and overpass construction with mountains beyond", caption: "Road and overpass construction" },
  { src: "/drone/norterra-construction.jpg", alt: "Aerial view of Norterra with home foundations and framing under construction", caption: "Norterra, construction progress" },
  { src: "/drone/lakin-park-construction-cropped.jpg", alt: "Aerial view of Lakin Park homes under construction beside green fields", caption: "Lakin Park, construction progress" },
  { src: "/drone/canopy-at-sundance.jpg", alt: "Aerial view of a finished community with carport canopies", caption: "Canopy at Sundance" },
  { src: "/drone/construction-intersection.jpg", alt: "Aerial view of a commercial building under construction at an intersection", caption: "Commercial construction" },
  { src: "/drone/commercial-building-construction-cropped.jpg", alt: "Aerial view of a commercial building under construction with the parking lot being graded around it", caption: "Construction progress" },
  { src: "/drone/apartment-community-cropped.jpg", alt: "Aerial view of a new apartment community at a main intersection, with mountains on the horizon", caption: "Apartment community" },
];

export const droneVideos = [
  { src: "/video/sundance-overview.mp4", poster: "/video/sundance-overview-poster.jpg", title: "Sundance", note: "Community overview, March 15, 2026" },
  { src: "/video/lakin-park-progress.mp4", poster: "/video/lakin-park-progress-poster.jpg", title: "Lakin Park", note: "Construction progress, February 15, 2026" },
  { src: "/video/norterra-progress.mp4", poster: "/video/norterra-progress-poster.jpg", title: "Norterra", note: "Construction progress, March 15, 2026" },
];

// Order maps to the staggered mosaic in components/PortfolioMosaic.tsx (A..L). Captions are not shown.
// `null` = empty spot shown as a striped placeholder.
export const groundPhotos: (Photo | null)[] = [
  { src: "/portfolio/high-street-car.jpg", alt: "Sports car driving down High Street at dusk under string lights, with the High Street banner", caption: "High Street, Phoenix", position: "100% center" },
  { src: "/portfolio/better-buzz-avondale.jpg", alt: "Better Buzz Coffee drive-through at dusk", caption: "Better Buzz Coffee, Avondale" },
  { src: "/portfolio/library-blue-floor.jpg", alt: "Bright library with a curved service desk, sculpted white ceiling and a blue terrazzo floor", caption: "Public library", position: "center 70%" },
  { src: "/portfolio/blvd-sculpture-avondale.jpg", alt: "Bright blue BLVD letter sculpture with a red heart beside a fountain and palm trees", caption: "The BLVD, Avondale", position: "40% center" },
  { src: "/portfolio/desert-diamond-casino.jpg", alt: "Casino gaming floor under colorful ceiling lighting", caption: "Desert Diamond Casino" },
  { src: "/portfolio/sky-harbor-rental-car-center.jpg", alt: "Airport station with a curved white roof and a plane flying overhead against a bright blue sky", caption: "Phoenix Sky Harbor", position: "25% center" },
  { src: "/portfolio/terrazzo-floor-mosaic.jpg", alt: "Colorful terrazzo floor with a large red, yellow and green flower pattern in a glass station", caption: "Terrazzo floor art", position: "0% center" },
  { src: "/portfolio/OK-0313-WEB.jpg", alt: "Optima Kierland residential tower against a blue sky", caption: "Optima Kierland, Scottsdale" },
  { src: "/portfolio/ftmd-web-lobby.jpg", alt: "We-Ko-Pa Casino Resort lobby with a terrazzo floor medallion, carved columns and chandeliers", caption: "We-Ko-Pa Casino Resort", position: "75% center" },
  { src: "/portfolio/restaurant-dusk-avondale.jpg", alt: "Restaurant exterior at dusk with a flag", caption: "Restaurant exterior, Avondale" },
  { src: "/portfolio/harkins-theatres-avondale.jpg", alt: "Harkins Theatres exterior lit up at night", caption: "Harkins Theatres, Avondale" },
  { src: "/portfolio/phoenix-childrens-avondale.jpg", alt: "Phoenix Children's medical building entrance at dusk with desert landscaping", caption: "Phoenix Children's, Avondale" },
];
