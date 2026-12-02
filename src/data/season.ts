// Classement du Top 14 2026-2027 — source : Wikipédia FR (Championnat de France de rugby à XV 2026-2027),
// mise à jour au 29 novembre 2026 (10 journées disputées). Les points incluent les bonus.
export const STANDINGS_DATE = "29 novembre 2026";

export type StandingRow = {
  pos: number;
  club: string; // slug
  played: number;
  won: number;
  drawn: number;
  lost: number;
  pf: number;
  pa: number;
  bo: number;
  bd: number;
  pts: number;
};

const raw: [string, number, number, number, number, number, number, number][] = [
  // slug, V, N, D, PP, PC, BO, BD
  ["toulouse", 7, 0, 3, 299, 244, 3, 1],
  ["pau", 7, 0, 3, 383, 291, 3, 1],
  ["bordeaux", 7, 0, 3, 313, 217, 4, 0],
  ["lyon", 6, 0, 4, 326, 297, 3, 1],
  ["montpellier", 6, 0, 4, 283, 208, 3, 0],
  ["la-rochelle", 6, 0, 4, 243, 244, 2, 0],
  ["toulon", 5, 0, 5, 253, 237, 3, 3],
  ["bayonne", 5, 0, 5, 290, 298, 2, 3],
  ["stade-francais", 4, 1, 5, 249, 269, 2, 1],
  ["clermont", 4, 0, 6, 261, 268, 1, 3],
  ["racing", 4, 0, 6, 249, 308, 1, 2],
  ["perpignan", 3, 0, 7, 272, 359, 0, 3],
  ["castres", 3, 0, 7, 192, 301, 0, 2],
  ["vannes", 2, 1, 7, 220, 292, 0, 1],
];

export const standings: StandingRow[] = raw.map(([club, v, n, d, pf, pa, bo, bd], i) => ({
  pos: i + 1,
  club,
  played: v + n + d,
  won: v,
  drawn: n,
  lost: d,
  pf,
  pa,
  bo,
  bd,
  pts: v * 4 + n * 2 + bo + bd,
}));

export const seasonFacts = [
  { label: "Début de la saison", value: "5 septembre 2026" },
  { label: "Fin de la phase régulière", value: "6 juin 2027 (26 journées)" },
  { label: "Barrages", value: "12 et 13 juin 2027" },
  { label: "Demi-finales", value: "19 et 20 juin 2027 — Stade Atlantique (Bordeaux)" },
  { label: "Finale", value: "26 juin 2027 — Stade de France" },
  { label: "Phase finale", value: "6 qualifiés : 1er et 2e en demi-finales, 3e à 6e en barrages" },
  { label: "Relégation", value: "14e relégué en Pro D2 ; 13e joue le match d'accession" },
  { label: "Tenant du titre", value: "Stade Toulousain (champion 2026, 25ᵉ Bouclier)" },
  { label: "Promu", value: "RC Vannes (champion de Pro D2 2025-2026)" },
  { label: "Relégué", value: "US Montauban (14e en 2025-2026)" },
];
