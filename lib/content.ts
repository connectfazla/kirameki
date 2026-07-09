import { MEDIA } from "./images";

export const NAV = [
  { label: "Programs", href: "#programs" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#mission" },
  { label: "Consultation", href: "#consultation" },
  { label: "Contact", href: "#footer" },
];

export const PROGRAMS = [
  {
    name: "Custom Programs",
    meta: "2 to 7 days · from ¥80,000 / person",
    body: "Regional cultural programs shaped around you, run hand in hand with local providers, farmers, and artisans across the Kitahiroshima valleys.",
    image: MEDIA.activity,
    featured: true,
  },
  {
    name: "Campervan Routes",
    meta: "from ¥15,000 / night · with Tokyo Campervans",
    body: "Self-paced mountain driving through forestry roads and rice terraces, with curated stops along the way.",
    image: MEDIA.countryside,
    featured: false,
  },
  {
    name: "Volunteer & Intern",
    meta: "application based · weeks to months",
    body: "Farm work, restoration, and language exchange. Live inside the community and give back to the countryside.",
    image: MEDIA.craft,
    featured: false,
  },
  {
    name: "Luxury Experiences",
    meta: "from ¥200,000 / group · coming soon",
    body: "Private artisan visits, kaiseki meals, and traditional workshops, arranged with the region's finest makers.",
    image: MEDIA.astroPark,
    featured: false,
  },
];

export const LOCATIONS = [
  {
    name: "Ootaya",
    kanji: "大田屋",
    tag: "Forestry",
    body: "A 1930s farmhouse restored around wood-fired baths and a working kamado. Sleeps four, six on request, with forestry workshops at the door.",
    capacity: "4 guests (6 on request)",
    image: MEDIA.ootaya,
  },
  {
    name: "Astro Park",
    kanji: "夢天文台",
    tag: "Stargazing",
    body: "Three houses gathered around Japan's second-largest private telescope. Tea ceremony, kimono, and an outdoor onsen under an unbroken sky.",
    capacity: "up to 19 across properties",
    image: MEDIA.astroPark,
  },
  {
    name: "Blue Art",
    kanji: "ブルーアート",
    tag: "Artist retreat",
    body: "A tatami guesthouse for solo travelers and painters. Slow days, north light, and room to make something of your own.",
    capacity: "1 to 8 guests",
    image: MEDIA.blueArt,
  },
];

export const PRESS = [
  {
    channel: "Yes Theory",
    title: "Why Does Japan Have 9,000,000 Abandoned Homes?",
    url: "https://youtu.be/PApu9YFk1HI",
    thumb: "/images/yt_PApu9YFk1HI.jpg",
  },
  {
    channel: "TAKASHii",
    title: "Why She Left Tokyo for a Life in Rural Japan",
    url: "https://youtu.be/byQQL_cCjXs",
    thumb: "/images/yt_byQQL_cCjXs.jpg",
  },
];

export const SUPPORT = [
  {
    title: "Restore a temple",
    body: "Fund the preservation of heritage structures that anchor these mountain communities.",
  },
  {
    title: "Support Kirameki",
    body: "Back the mission to keep rural Japan living, working, and open to the world.",
  },
  {
    title: "Partner with us",
    body: "Collaboration for local makers and companies who want to build the countryside's future.",
  },
];

export const CONTACT = {
  address: "2942-1 Honji, Kitahiroshima, Yamagata-Gun, Hiroshima 731-1526, Japan",
  email: "team@kirameki.earth",
  instagram: "https://www.instagram.com/kirameki.earth",
  instagramHandle: "@kirameki.earth",
};

export const LEGAL = [
  "Guest Terms",
  "Privacy Policy",
  "Liability Disclaimer",
  "Commercial Disclosure",
  "Imprint",
];
