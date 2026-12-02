import type { Club, ClubPlayers, Player, PlayerIndexItem } from "@/lib/types";
import { clubsA } from "./clubs-a";
import { clubsB } from "./clubs-b";
import toulouse from "./players/toulouse.json";
import montpellier from "./players/montpellier.json";
import stadeFrancais from "./players/stade-francais.json";
import pau from "./players/pau.json";
import racing from "./players/racing.json";
import laRochelle from "./players/la-rochelle.json";
import clermont from "./players/clermont.json";
import bordeaux from "./players/bordeaux.json";
import toulon from "./players/toulon.json";
import castres from "./players/castres.json";
import lyon from "./players/lyon.json";
import bayonne from "./players/bayonne.json";
import perpignan from "./players/perpignan.json";
import vannes from "./players/vannes.json";

export const clubs: Club[] = [...clubsA, ...clubsB];

const playersByClub: Record<string, ClubPlayers> = {
  toulouse: toulouse as unknown as ClubPlayers,
  montpellier: montpellier as unknown as ClubPlayers,
  "stade-francais": stadeFrancais as unknown as ClubPlayers,
  pau: pau as unknown as ClubPlayers,
  racing: racing as unknown as ClubPlayers,
  "la-rochelle": laRochelle as unknown as ClubPlayers,
  clermont: clermont as unknown as ClubPlayers,
  bordeaux: bordeaux as unknown as ClubPlayers,
  toulon: toulon as unknown as ClubPlayers,
  castres: castres as unknown as ClubPlayers,
  lyon: lyon as unknown as ClubPlayers,
  bayonne: bayonne as unknown as ClubPlayers,
  perpignan: perpignan as unknown as ClubPlayers,
  vannes: vannes as unknown as ClubPlayers,
};

export function getClub(slug: string): Club | undefined {
  return clubs.find((c) => c.slug === slug);
}

export function getClubPlayers(slug: string): ClubPlayers {
  return playersByClub[slug] ?? { current: [], legends: [] };
}

export const POSITION_ORDER = [
  "Pilier",
  "Talonneur",
  "Deuxième ligne",
  "Troisième ligne",
  "Demi de mêlée",
  "Demi d'ouverture",
  "Centre",
  "Ailier",
  "Arrière",
];

export const POSITION_GROUP: Record<string, "Avants" | "Arrières"> = {
  Pilier: "Avants",
  Talonneur: "Avants",
  "Deuxième ligne": "Avants",
  "Troisième ligne": "Avants",
  "Demi de mêlée": "Arrières",
  "Demi d'ouverture": "Arrières",
  Centre: "Arrières",
  Ailier: "Arrières",
  Arrière: "Arrières",
};

export function allPlayers(): Player[] {
  return clubs.flatMap((c) => {
    const p = getClubPlayers(c.slug);
    return [...p.current, ...p.legends];
  });
}

const byId = new Map<string, Player>();
for (const p of allPlayers()) byId.set(`${p.id}`, p);

export function getPlayer(id: string): Player | undefined {
  return byId.get(id);
}

export function playerIndex(): PlayerIndexItem[] {
  return allPlayers().map((p) => ({
    id: p.id,
    name: p.name,
    club: p.club,
    status: p.status,
    pos: p.pos,
    nat: p.nat,
    photo: p.photo,
    caps: p.caps,
    birth: p.birth,
    tagline: p.tagline ?? null,
  }));
}

export function budgetRank(slug: string): number {
  const sorted = [...clubs].sort((a, b) => b.budget - a.budget);
  const club = getClub(slug);
  if (!club) return 0;
  return sorted.findIndex((c) => c.budget === club.budget) + 1;
}

export function ageFromBirth(birth: string | null, ref = new Date()): number | null {
  if (!birth) return null;
  const d = new Date(birth);
  if (Number.isNaN(d.getTime())) return null;
  let age = ref.getFullYear() - d.getFullYear();
  const m = ref.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && ref.getDate() < d.getDate())) age--;
  return age;
}

export function formatBirth(birth: string | null): string | null {
  if (!birth) return null;
  const d = new Date(birth + "T12:00:00");
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

export const totalPlayers = () => clubs.reduce((n, c) => n + getClubPlayers(c.slug).current.length, 0);
export const totalLegends = () => clubs.reduce((n, c) => n + getClubPlayers(c.slug).legends.length, 0);
