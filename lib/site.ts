// Single source for business facts. Search engines and AI tools compare these
// against Google Business Profile and directories, so keep them identical everywhere.
export const site = {
  name: "PT Design",
  fullName: "PT Design Drone Photo & Video",
  owner: "Patricia Thornham",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ptdesign.net",
  photographyUrl: "https://photo.ptdesign.net",
  instagram: { handle: "thornagram", url: "https://www.instagram.com/thornagram/" },
  // Not shown on the site (anti-scraping). Only the quote form uses it, until a form sender replaces mailto.
  email: "thorn@ptdesign.net" as string | null,
  // Shown only as an image (public/brand/phone-*.png) so scrapers can't read it.
  phoneImage: { dark: "/brand/phone-dark.png", light: "/brand/phone-light.png", width: 356, height: 72 },
  city: "Phoenix",
  region: "AZ",
  areaServed: "Phoenix metro and Maricopa County, Arizona",
  areaServedDetail:
    "Phoenix metro and all of Maricopa County. Tucson and Flagstaff by arrangement, and multi-state campaigns such as freeway signage.",
  faaSince: "April 2017",
  yearsPhotographing: "15+",
  equipment: ["DJI Mavic 4 Pro", "DJI Air 3S"],
  description:
    "Drone photography and aerial video in Phoenix, Arizona by Patricia Thornham, a professional architectural photographer with 15+ years of experience. FAA Part 107 certified since 2017 and fully insured. Aerial photos and video for architects, builders and developers: construction progress, building exteriors, HOA communities, signage, and land and lots.",
};

// The home page is one long page; most menu items jump to its sections.
export const nav = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Drone services" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const pages = ["/", "/faq", "/contact"];
