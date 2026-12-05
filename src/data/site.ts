export const SITE = {
  name: "SV SPORTS",
  city: "Coimbatore",
  region: "Tamil Nadu, India",
  address: "Coimbatore, Tamil Nadu, India",
  phone: "9876543210",
  phoneHref: "tel:+919876543210",
  // Email kept exactly as supplied by the client.
  email: "SV.sports@gmail.om",
  emailHref: "mailto:SV.sports@gmail.om",
  whatsappHref: "https://wa.me/919876543210",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Coimbatore%2C+Tamil+Nadu%2C+India",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  youtube: "https://www.youtube.com/",
};

export const whatsappLink = (text: string) =>
  `${SITE.whatsappHref}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body = "") =>
  `${SITE.emailHref}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export type NavLink = { label: string; href: string };
export type MegaGroup = { title: string; links: NavLink[] };
export type NavItem = { label: string; href: string; mega?: MegaGroup[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about/",
    mega: [
      {
        title: "SV Sports",
        links: [
          { label: "About SV Sports", href: "/about/" },
          { label: "Our Story", href: "/about/story/" },
          { label: "Our Vision", href: "/about/vision/" },
          { label: "Our Mission", href: "/about/mission/" },
        ],
      },
      {
        title: "Community",
        links: [
          { label: "Why SV Sports", href: "/about/why-sv-sports/" },
          { label: "Sports Community", href: "/about/community/" },
          { label: "Blog", href: "/blog/" },
          { label: "FAQs", href: "/faq/" },
        ],
      },
    ],
  },
  {
    label: "Sports",
    href: "/sports/",
    mega: [
      {
        title: "Field & Court",
        links: [
          { label: "Football", href: "/sports/football/" },
          { label: "Cricket", href: "/sports/cricket/" },
          { label: "Basketball", href: "/sports/basketball/" },
          { label: "Volleyball", href: "/sports/volleyball/" },
          { label: "Hockey", href: "/sports/hockey/" },
          { label: "Kabaddi", href: "/sports/kabaddi/" },
        ],
      },
      {
        title: "Racket",
        links: [
          { label: "Badminton", href: "/sports/badminton/" },
          { label: "Tennis", href: "/sports/tennis/" },
          { label: "Table Tennis", href: "/sports/table-tennis/" },
          { label: "Golf", href: "/sports/golf/" },
        ],
      },
      {
        title: "Train & Move",
        links: [
          { label: "Running", href: "/sports/running/" },
          { label: "Athletics", href: "/sports/athletics/" },
          { label: "Gym & Fitness", href: "/sports/gym-fitness/" },
          { label: "Yoga", href: "/sports/yoga/" },
          { label: "Boxing", href: "/sports/boxing/" },
          { label: "Martial Arts", href: "/sports/martial-arts/" },
        ],
      },
      {
        title: "Outdoor & Water",
        links: [
          { label: "Swimming", href: "/sports/swimming/" },
          { label: "Cycling", href: "/sports/cycling/" },
          { label: "Skating", href: "/sports/skating/" },
          { label: "Outdoor Sports", href: "/sports/outdoor/" },
          { label: "All Sports", href: "/sports/" },
        ],
      },
    ],
  },
  {
    label: "Products",
    href: "/products/",
    mega: [
      {
        title: "Discover",
        links: [
          { label: "All Products", href: "/products/" },
          { label: "Featured Products", href: "/products/featured/" },
          { label: "New Arrivals", href: "/products/new-arrivals/" },
          { label: "Popular Products", href: "/products/popular/" },
          { label: "Product Highlights", href: "/products/highlights/" },
        ],
      },
      {
        title: "Experience",
        links: [
          { label: "3D Product Gallery", href: "/gallery/3d/" },
          { label: "Size Guide", href: "/size-guide/" },
          { label: "Enquire Now", href: "/contact/" },
        ],
      },
    ],
  },
  {
    label: "Footwear",
    href: "/footwear/",
    mega: [
      {
        title: "Performance",
        links: [
          { label: "Running Shoes", href: "/footwear/running-shoes/" },
          { label: "Football Boots", href: "/footwear/football-boots/" },
          { label: "Cricket Shoes", href: "/footwear/cricket-shoes/" },
          { label: "Basketball Shoes", href: "/footwear/basketball-shoes/" },
          { label: "Athletics Spikes", href: "/footwear/athletics-spikes/" },
          { label: "Tennis Shoes", href: "/footwear/tennis-shoes/" },
        ],
      },
      {
        title: "Train & Everyday",
        links: [
          { label: "Training Shoes", href: "/footwear/training-shoes/" },
          { label: "Gym Shoes", href: "/footwear/gym-shoes/" },
          { label: "Badminton Shoes", href: "/footwear/badminton-shoes/" },
          { label: "Walking Shoes", href: "/footwear/walking-shoes/" },
          { label: "Casual Sneakers", href: "/footwear/casual-sneakers/" },
          { label: "Kids' Sports Shoes", href: "/footwear/kids-shoes/" },
        ],
      },
    ],
  },
  {
    label: "Sportswear",
    href: "/sportswear/",
    mega: [
      {
        title: "Shop by Fit",
        links: [
          { label: "Men's Sportswear", href: "/sportswear/men/" },
          { label: "Women's Sportswear", href: "/sportswear/women/" },
          { label: "Kids' Sportswear", href: "/sportswear/kids/" },
          { label: "Athleisure", href: "/sportswear/athleisure/" },
        ],
      },
      {
        title: "Team & Training",
        links: [
          { label: "Sports Jerseys", href: "/sportswear/jerseys/" },
          { label: "Football Jerseys", href: "/sportswear/football-jerseys/" },
          { label: "Cricket Jerseys", href: "/sportswear/cricket-jerseys/" },
          { label: "Gym Wear", href: "/sportswear/gym-wear/" },
          { label: "Training Wear", href: "/sportswear/training-wear/" },
        ],
      },
      {
        title: "Layers",
        links: [
          { label: "Tracksuits", href: "/sportswear/tracksuits/" },
          { label: "Compression Wear", href: "/sportswear/compression-wear/" },
          { label: "Sports Jackets", href: "/sportswear/jackets/" },
        ],
      },
    ],
  },
  {
    label: "Equipment",
    href: "/equipment/",
    mega: [
      {
        title: "Equipment",
        links: [
          { label: "Cricket Equipment", href: "/equipment/cricket/" },
          { label: "Football Equipment", href: "/equipment/football/" },
          { label: "Fitness Equipment", href: "/equipment/fitness/" },
          { label: "Sports Bags", href: "/equipment/bags/" },
          { label: "Sports Accessories", href: "/equipment/accessories/" },
        ],
      },
    ],
  },
  { label: "Brands", href: "/brands/" },
  {
    label: "Gallery",
    href: "/gallery/",
    mega: [
      {
        title: "Gallery",
        links: [
          { label: "Sports Gallery", href: "/gallery/" },
          { label: "3D Product Gallery", href: "/gallery/3d/" },
          { label: "Video Gallery", href: "/gallery/video/" },
        ],
      },
    ],
  },
  { label: "Contact", href: "/contact/" },
];

export const FOOTER: MegaGroup[] = [
  {
    title: "About SV Sports",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Our Story", href: "/about/story/" },
      { label: "Our Vision", href: "/about/vision/" },
      { label: "Our Mission", href: "/about/mission/" },
      { label: "Why SV Sports", href: "/about/why-sv-sports/" },
      { label: "Sports Community", href: "/about/community/" },
    ],
  },
  {
    title: "Sports",
    links: [
      { label: "Football", href: "/sports/football/" },
      { label: "Cricket", href: "/sports/cricket/" },
      { label: "Athletics", href: "/sports/athletics/" },
      { label: "Running", href: "/sports/running/" },
      { label: "Gym & Fitness", href: "/sports/gym-fitness/" },
      { label: "Basketball", href: "/sports/basketball/" },
      { label: "Badminton", href: "/sports/badminton/" },
      { label: "Tennis", href: "/sports/tennis/" },
      { label: "Volleyball", href: "/sports/volleyball/" },
      { label: "Swimming", href: "/sports/swimming/" },
      { label: "Cycling", href: "/sports/cycling/" },
      { label: "Boxing", href: "/sports/boxing/" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Sports Shoes", href: "/footwear/" },
      { label: "Sportswear", href: "/sportswear/" },
      { label: "Jerseys", href: "/sportswear/jerseys/" },
      { label: "Tracksuits", href: "/sportswear/tracksuits/" },
      { label: "Training Wear", href: "/sportswear/training-wear/" },
      { label: "Sports Equipment", href: "/equipment/" },
      { label: "Sports Bags", href: "/equipment/bags/" },
      { label: "Accessories", href: "/equipment/accessories/" },
    ],
  },
  {
    title: "Brands",
    links: [
      { label: "Nike", href: "/brands/nike/" },
      { label: "Puma", href: "/brands/puma/" },
      { label: "Adidas", href: "/brands/adidas/" },
      { label: "Reebok", href: "/brands/reebok/" },
      { label: "Asics", href: "/brands/asics/" },
      { label: "Yonex", href: "/brands/yonex/" },
      { label: "SG", href: "/brands/sg/" },
      { label: "SS", href: "/brands/ss/" },
      { label: "Nivia", href: "/brands/nivia/" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Product Gallery", href: "/gallery/" },
      { label: "3D Showcase", href: "/gallery/3d/" },
      { label: "Video Gallery", href: "/gallery/video/" },
      { label: "New Arrivals", href: "/products/new-arrivals/" },
      { label: "Featured Products", href: "/products/featured/" },
      { label: "Blog", href: "/blog/" },
    ],
  },
  {
    title: "Customer Information",
    links: [
      { label: "Contact Us", href: "/contact/" },
      { label: "FAQs", href: "/faq/" },
      { label: "Size Guide", href: "/size-guide/" },
      { label: "Privacy Policy", href: "/privacy/" },
      { label: "Terms & Conditions", href: "/terms/" },
    ],
  },
];

export const BRAND_DISCLAIMER =
  "Brand names are trademarks of their respective owners and are shown to describe the categories SV SPORTS stocks. SV SPORTS is an independent sports store and does not claim to be an official or authorised partner of any brand. Product visuals are illustrative renders; models, colours and availability vary — please contact us to confirm.";
