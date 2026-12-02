export type CareerEntry = {
  season: string;
  club: string;
  matches: number | null;
  points: number | null;
};

export type NationalEntry = {
  years: string;
  team: string;
  caps: number | null;
  points: number | null;
};

export type PalmaresGroup = {
  title: string;
  items: { t: string; l: number; h?: number }[];
};

export type Player = {
  id: string;
  name: string;
  club: string;
  status: "current" | "legend";
  pos: string | null;
  birth: string | null;
  nat: string[];
  caps: number | null;
  capPts: number | null;
  prevClub: string | null;
  formed: boolean;
  loan: boolean;
  arrival: number | null;
  wiki: string | null;
  photo: string | null;
  heightCm: number | null;
  birthPlace: string | null;
  nickname: string | null;
  fullName: string | null;
  positionLabel: string | null;
  intro: string | null;
  career: CareerEntry[];
  national: NationalEntry[];
  palmares: PalmaresGroup[];
  span: {
    from: number;
    to: number | null;
    matches: number | null;
    points: number | null;
    open: boolean;
  } | null;
  tagline?: string | null;
};

export type ClubPlayers = { current: Player[]; legends: Player[] };

export type Honour = {
  label: string;
  count: number;
  years: number[];
  tier: "national" | "europe" | "second" | "runner";
};

export type TimelineEvent = { year: string; title: string; text: string };

export type Sponsor = { name: string; role: string };

export type Club = {
  slug: string;
  name: string;
  short: string;
  nicknames: string[];
  city: string;
  region: string;
  founded: string;
  foundedYear: number;
  colors: { primary: string; accent: string; label: string };
  stadium: { name: string; capacity: number };
  budget: number;
  coach: string;
  captains: string[];
  president: string;
  lastPromotion: string;
  ranking2526: string;
  europe2627: "Champions Cup" | "Challenge Cup";
  logo: string;
  website: string;
  tagline: string;
  about: string;
  honours: Honour[];
  timeline: TimelineEvent[];
  kit: { brand: string; confirmed: boolean; note?: string };
  partners: Sponsor[];
  records: { label: string; value: string }[];
  titles: number;
};

export type PlayerIndexItem = {
  id: string;
  name: string;
  club: string;
  status: "current" | "legend";
  pos: string | null;
  nat: string[];
  photo: string | null;
  caps: number | null;
  birth: string | null;
  tagline: string | null;
};
