import type { ModelSpec } from "./types";

export type AboutPage = {
  slug: string;
  title: string;
  kicker: string;
  headline: string;
  intro: string;
  model: ModelSpec;
  sections: { title: string; text: string }[];
  stats?: { value: string; label: string }[];
};

export const ABOUT_PAGES: AboutPage[] = [
  {
    slug: "story", title: "Our Story", kicker: "Since Day One",
    headline: "Born on Coimbatore's playgrounds.",
    intro: "SV SPORTS started with a simple belief: every athlete in Coimbatore — the school sprinter, the weekend cricketer, the first-time gym member — deserves access to the right gear and honest advice.",
    model: { kind: "cricketBat", color: "#e3c08d", accent: "#FF5B24" },
    sections: [
      { title: "Where it began", text: "Our first customers were local cricket and football teams who needed reliable bats, balls and boots without travelling to bigger cities. We listened to coaches and players, and stocked what they actually used." },
      { title: "Growing with the city", text: "As Coimbatore's running clubs, badminton academies and gyms grew, so did SV SPORTS. Today we cover more than twenty sports, from kabaddi to cycling." },
      { title: "Still personal", text: "We still fit shoes by hand, still knock in bats on request and still remember our regulars by name. That's the part of our story we never want to change." },
    ],
  },
  {
    slug: "vision", title: "Our Vision", kicker: "Looking Ahead",
    headline: "Every athlete, properly equipped.",
    intro: "Our vision is a Coimbatore where talent is never held back by the wrong shoe, the wrong bat or the wrong advice.",
    model: { kind: "runner", color: "#111", accent: "#C6FF35" },
    sections: [
      { title: "Access", text: "Bring trusted sports brands and quality equipment within reach of schools, clubs and individual players across the region." },
      { title: "Knowledge", text: "Help every customer understand what they're buying — why a shoe fits, why a racket suits their style, why a ball suits their surface." },
      { title: "Experience", text: "Make discovering sports gear feel exciting, through a showroom and digital experience that celebrates performance." },
    ],
  },
  {
    slug: "mission", title: "Our Mission", kicker: "What Drives Us",
    headline: "Gear right. Play better.",
    intro: "Our mission is to match every athlete with equipment that fits their sport, their level and their body — with advice they can trust.",
    model: { kind: "football", color: "#f4f4f4", accent: "#111" },
    sections: [
      { title: "Honest advice", text: "We recommend what suits you, not what's most expensive." },
      { title: "Wide range", text: "Twenty-plus sports, footwear, apparel and equipment under one roof." },
      { title: "Support local sport", text: "Partnering with schools, academies and tournaments around Coimbatore." },
    ],
  },
  {
    slug: "why-sv-sports", title: "Why SV Sports", kicker: "The Difference",
    headline: "More than a sports store.",
    intro: "Here's why players, parents and coaches across Coimbatore choose SV SPORTS.",
    model: { kind: "glove", color: "#c8102e", accent: "#f5f5f5" },
    sections: [
      { title: "Expert fitting", text: "Shoe fitting, bat selection and racket balance checks done in person." },
      { title: "Team & bulk orders", text: "Jerseys, tracksuits and equipment for schools, colleges, corporates and clubs." },
      { title: "Multi-brand range", text: "Indian and international brands side by side, so you can compare properly." },
      { title: "After-purchase care", text: "Guidance on bat knocking, restringing, shoe care and sizing exchanges as per store policy." },
    ],
    stats: [
      { value: "20+", label: "Sports covered" },
      { value: "17", label: "Brands showcased" },
      { value: "100s", label: "Products in store" },
      { value: "1", label: "Coimbatore home" },
    ],
  },
  {
    slug: "community", title: "Sports Community", kicker: "Play Together",
    headline: "Coimbatore plays here.",
    intro: "From early-morning runners to school kabaddi teams, SV SPORTS is proud to be part of Coimbatore's sporting community.",
    model: { kind: "basketball", color: "#d9661f", accent: "#111" },
    sections: [
      { title: "Schools & academies", text: "We work with physical education teachers and coaches to equip their students for sports days, tournaments and training camps." },
      { title: "Clubs & leagues", text: "Running clubs, cricket leagues, badminton groups and football clubs — talk to us about team kits and equipment." },
      { title: "Events", text: "Planning a tournament, marathon or sports day? Contact us about equipment, jerseys and medals." },
      { title: "Share your game", text: "Tag SV SPORTS on Instagram with your match moments — we love seeing our community in action." },
    ],
  },
];

export const ABOUT_MAIN = {
  headline: "Where passion meets performance.",
  intro: "SV SPORTS is a Coimbatore sports store showcasing footwear, sportswear and equipment for more than twenty sports. We are players ourselves — and we built SV SPORTS to give athletes of every age a place to discover, try and choose the right gear.",
  pillars: [
    { title: "Discover", text: "Explore products across sports, footwear, apparel and equipment — online in 3D and in person at our store." },
    { title: "Experience", text: "Hold the bat, feel the shoe, test the racket. We believe sports gear is chosen with your hands." },
    { title: "Perform", text: "Leave with gear that fits your game, plus the advice to use and care for it." },
  ],
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  model: ModelSpec;
  body: { heading?: string; text: string }[];
};

export const BLOG: BlogPost[] = [
  {
    slug: "how-to-choose-running-shoes", title: "How to Choose the Right Running Shoes",
    excerpt: "Cushioning, stability, fit and drop — a simple guide for new and returning runners.",
    date: "2026-11-18", readTime: "5 min", category: "Running", model: { kind: "runner", color: "#111", accent: "#FF5B24" },
    body: [
      { text: "The right running shoe makes every kilometre more comfortable and lowers your chance of niggles. Here's how to choose." },
      { heading: "1. Know your running", text: "Daily easy runs need cushioning and durability. Speed sessions and races suit lighter, more responsive shoes. Trail runs need grippy outsoles." },
      { heading: "2. Neutral or stability", text: "If your foot rolls inward a lot when you land, a stability shoe can help. Most runners do well in neutral shoes — try both in store." },
      { heading: "3. Fit is everything", text: "Leave about a thumb's width in front of your longest toe. Your heel shouldn't slip and the midfoot should feel secure, not tight." },
      { heading: "4. Try them late in the day", text: "Feet swell as the day goes on, just like on a run. Shopping in the evening gives a more accurate fit." },
    ],
  },
  {
    slug: "english-vs-kashmir-willow", title: "English Willow vs Kashmir Willow: Which Bat Is Right?",
    excerpt: "Understand the difference between the two most common cricket bat woods before you buy.",
    date: "2026-11-02", readTime: "6 min", category: "Cricket", model: { kind: "cricketBat", color: "#e3c08d", accent: "#C6FF35" },
    body: [
      { text: "Almost every cricketer faces this question when buying a new bat. Both woods have their place." },
      { heading: "English willow", text: "Softer and more fibrous, English willow offers better ball rebound and a bigger 'ping'. It's preferred for leather-ball matches but needs proper knocking-in and care." },
      { heading: "Kashmir willow", text: "Harder and denser, Kashmir willow is more durable and better value for practice, school cricket and beginners." },
      { heading: "Our advice", text: "If you're playing regular leather-ball cricket, invest in English willow. For learning, practice or tennis-ball cricket, Kashmir willow is a smart choice." },
    ],
  },
  {
    slug: "football-boot-stud-guide", title: "FG, AG or TF? A Football Boot Stud Guide",
    excerpt: "Pick the right soleplate for grass, artificial grass and hard turf pitches.",
    date: "2026-10-20", readTime: "4 min", category: "Football", model: { kind: "boot", color: "#f4f4f4", accent: "#C6FF35" },
    body: [
      { text: "Using the wrong studs can mean slipping, wearing out boots fast, or putting strain on your knees and ankles." },
      { heading: "FG — Firm Ground", text: "Designed for natural grass. Bladed or conical studs dig in for traction." },
      { heading: "AG — Artificial Grass", text: "More, shorter, hollow studs spread pressure on long-pile artificial pitches." },
      { heading: "TF — Turf", text: "Small rubber nubs grip hard, short artificial surfaces common in city five-a-side arenas." },
    ],
  },
  {
    slug: "badminton-racket-balance", title: "Head-Heavy, Head-Light or Even? Badminton Racket Balance Explained",
    excerpt: "How balance and weight change the way your racket plays.",
    date: "2026-10-05", readTime: "5 min", category: "Badminton", model: { kind: "badmintonRacket", color: "#1a1a1a", accent: "#C6FF35" },
    body: [
      { text: "Balance describes where the weight sits along the racket — and it changes everything about how it feels." },
      { heading: "Head-heavy", text: "More weight in the head adds momentum for powerful smashes. Great for attacking back-court players." },
      { heading: "Head-light", text: "Faster to swing and easier to manoeuvre — ideal for doubles front-court players and defensive styles." },
      { heading: "Even balance", text: "A mix of both, suiting all-round players and beginners still discovering their style." },
    ],
  },
  {
    slug: "home-gym-starter-kit", title: "Build a Home Gym Starter Kit",
    excerpt: "Five pieces of equipment that cover almost every beginner workout.",
    date: "2026-09-22", readTime: "4 min", category: "Fitness", model: { kind: "dumbbell", color: "#1a1a1a", accent: "#FF5B24" },
    body: [
      { text: "You don't need a room full of machines. These five items let you train strength, cardio and mobility at home." },
      { heading: "Dumbbells", text: "A pair of dumbbells (or adjustable set) covers presses, rows, squats and lunges." },
      { heading: "Resistance bands", text: "Light, portable and great for warm-ups, mobility and assistance work." },
      { heading: "Kettlebell", text: "Swings and goblet squats build power and conditioning." },
      { heading: "Yoga mat & skipping rope", text: "A mat for floor work and stretching, a rope for fast cardio." },
    ],
  },
  {
    slug: "caring-for-sports-shoes", title: "How to Care for Your Sports Shoes",
    excerpt: "Simple habits that keep your shoes performing for longer.",
    date: "2026-09-08", readTime: "3 min", category: "Footwear", model: { kind: "runner", color: "#f2f2f2", accent: "#C6FF35" },
    body: [
      { text: "Sports shoes are an investment. A little care keeps them comfortable and supportive." },
      { heading: "Air them out", text: "Remove insoles after use and let shoes dry naturally — never on a heater or in direct harsh sun." },
      { heading: "Clean gently", text: "Use a soft brush and mild soap. Avoid washing machines, which can damage glue and foams." },
      { heading: "Rotate pairs", text: "If you train daily, rotating two pairs lets foams recover between sessions." },
    ],
  },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "Can I buy products on this website?", a: "No. This website is a showcase of the products and categories SV SPORTS offers. To check availability or buy, please call, WhatsApp, email or visit our store in Coimbatore." },
  { q: "How do I enquire about a product?", a: "Use the Enquire Now button on any product or the form on the Contact page. It opens a pre-filled WhatsApp message or email so you can send it directly to us." },
  { q: "Are the prices shown online?", a: "We don't list prices online because they vary by model, size and stock. Contact us for current pricing." },
  { q: "Are the 3D models exact replicas of the products?", a: "No. Our 3D models are stylised, real-time representations of each product type to help you explore. Colours, details and branding of the actual products will differ — please see them in store or ask us for photos." },
  { q: "Do you handle team and bulk orders?", a: "Yes. We supply jerseys, tracksuits and equipment for schools, colleges, academies, corporate teams and tournaments. Share your requirements through the enquiry form." },
  { q: "Are you an authorised dealer of the brands shown?", a: "Brand pages show the categories of branded products we stock. Brand names belong to their respective owners, and we don't claim official partnerships on this website. Ask us about specific products and warranties." },
  { q: "Can you help me choose the right size?", a: "Yes. See our Size Guide for general guidance, and visit the store for in-person fitting of shoes, bats, rackets and apparel." },
  { q: "Where is SV SPORTS located?", a: "SV SPORTS is in Coimbatore, Tamil Nadu, India. Call 9876543210 for directions and store hours." },
  { q: "Do you offer bat knocking or racket restringing?", a: "Ask us in store or by phone — we can advise on bat preparation and racket stringing options." },
];

export const SIZE_GUIDES = {
  shoes: {
    title: "Footwear (UK / India sizing)",
    head: ["UK / India", "EU", "US Men", "US Women", "Foot length (cm)"],
    rows: [
      ["5", "38", "6", "7", "24.0"],
      ["6", "39", "7", "8", "24.8"],
      ["7", "40.5", "8", "9", "25.5"],
      ["8", "42", "9", "10", "26.4"],
      ["9", "43", "10", "11", "27.3"],
      ["10", "44.5", "11", "12", "28.0"],
      ["11", "46", "12", "13", "28.8"],
    ],
  },
  apparel: {
    title: "Apparel (chest, adults)",
    head: ["Size", "Chest (in)", "Chest (cm)", "Waist (in)"],
    rows: [
      ["XS", "32–34", "81–86", "26–28"],
      ["S", "35–37", "89–94", "28–30"],
      ["M", "38–40", "96–102", "31–33"],
      ["L", "41–43", "104–109", "34–36"],
      ["XL", "44–46", "112–117", "37–39"],
      ["XXL", "47–49", "119–124", "40–42"],
    ],
  },
  bats: {
    title: "Cricket bat sizes",
    head: ["Bat size", "Player height", "Approx. age"],
    rows: [
      ["Size 1", "Up to 4'3\"", "4–5"],
      ["Size 3", "4'3\" – 4'6\"", "6–8"],
      ["Size 5", "4'9\" – 4'11\"", "9–10"],
      ["Size 6", "4'11\" – 5'2\"", "11–12"],
      ["Harrow", "5'2\" – 5'5\"", "13–15"],
      ["Short Handle", "5'5\" – 6'2\"", "Adult"],
      ["Long Handle", "6'2\"+", "Adult (tall)"],
    ],
  },
  balls: {
    title: "Ball sizes",
    head: ["Sport", "Size", "Typical use"],
    rows: [
      ["Football", "5", "Ages 12+ / adult matches"],
      ["Football", "4", "Ages 8–12"],
      ["Football", "3", "Under 8"],
      ["Basketball", "7", "Men"],
      ["Basketball", "6", "Women & youth"],
      ["Basketball", "5", "Kids"],
      ["Volleyball", "5", "Standard (ages 12+)"],
    ],
  },
};
