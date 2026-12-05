export type ModelKind =
  | "football"
  | "basketball"
  | "volleyball"
  | "tennisBall"
  | "cricketBall"
  | "plainBall"
  | "cricketBat"
  | "runner"
  | "boot"
  | "spike"
  | "badmintonRacket"
  | "tennisRacket"
  | "shuttle"
  | "glove"
  | "dumbbell"
  | "kettlebell"
  | "jersey"
  | "helmet"
  | "bag"
  | "bottle"
  | "hockeyStick"
  | "mat"
  | "paddle"
  | "goggles"
  | "cone";

export type ModelSpec = {
  kind: ModelKind;
  /** main colour */
  color?: string;
  /** accent colour */
  accent?: string;
  /** optional model variant, e.g. helmet grill */
  variant?: string;
};

export type Group = "sports" | "footwear" | "sportswear" | "equipment";

export type Collection = {
  group: Group;
  slug: string;
  title: string;
  kicker: string;
  headline: string;
  intro: string;
  accent: "orange" | "neon" | "silver";
  model: ModelSpec;
  items: string[];
  highlights: { title: string; text: string }[];
  tip: string;
  /** extra product tags that also belong to this collection (key `${group}/${slug}` always matches) */
  tags?: string[];
};

export type Product = {
  id: string;
  name: string;
  brand: string; // brand slug
  sport: string; // sport slug
  category: string; // human label
  tags: string[];
  model: ModelSpec;
  colorway: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  featured?: boolean;
  isNew?: boolean;
  popular?: boolean;
  highlight?: boolean;
};

export type Brand = {
  slug: string;
  name: string;
  origin: string;
  known: string;
  description: string;
  categories: string[];
  model: ModelSpec;
};
