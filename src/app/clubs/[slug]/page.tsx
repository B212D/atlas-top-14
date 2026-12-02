import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ageFromBirth, budgetRank, clubs, getClub, getClubPlayers } from "@/data";
import { countryName } from "@/lib/countries";
import type { PlayerIndexItem } from "@/lib/types";
import { SquadView } from "@/components/SquadView";
import { ClubLogo, fmtBudget, PlayerCard, SectionTitle, StatTile } from "@/components/ui";

export const revalidate = 86400;

export function generateStaticParams() {
  return clubs.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) return {};
  return {
    title: `${club.name} — effectif, histoire, palmarès 2026-2027`,
    description: `${club.name} : ${club.tagline} Budget ${fmtBudget(club.budget)}, stade ${club.stadium.name}, effectif 2026-2027, légendes et sponsors.`,
  };
}

const TIER_STYLE: Record<string, string> = {
  national: "border-gold-400/50 bg-gold-500/10",
  europe: "border-sky-300/40 bg-sky-400/10",
  second: "border-emerald-300/30 bg-emerald-400/10",
  runner: "border-white/15 bg-white/[0.03]",
};

export default async function ClubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) notFound();

  const { current, legends } = getClubPlayers(slug);
  const ages = current.map((p) => ageFromBirth(p.birth)).filter((a): a is number => a !== null);
  const avgAge = ages.length ? (ages.reduce((a, b) => a + b, 0) / ages.length).toFixed(1).replace(".", ",") : "—";
  const internationals = current.filter((p) => (p.caps ?? 0) > 0).length;
  const nations = new Set(current.flatMap((p) => p.nat.slice(0, 1)));
  const formed = current.filter((p) => p.formed).length;
  const frenchCount = current.filter((p) => p.nat[0] === "FRA").length;
  const topCaps = [...current].filter((p) => p.caps).sort((a, b) => (b.caps ?? 0) - (a.caps ?? 0)).slice(0, 5);

  const idx: PlayerIndexItem[] = current.map((p) => ({
    id: p.id, name: p.name, club: p.club, status: p.status, pos: p.pos, nat: p.nat, photo: p.photo, caps: p.caps, birth: p.birth, tagline: null,
  }));

  const i = clubs.findIndex((c) => c.slug === slug);
  const prev = clubs[(i + clubs.length - 1) % clubs.length];
  const next = clubs[(i + 1) % clubs.length];

  const facts: [string, string][] = [
    ["Fondation", club.founded],
    ["Ville", `${club.city} (${club.region})`],
    ["Stade", `${club.stadium.name} — ${club.stadium.capacity.toLocaleString("fr-FR")} places`],
    ["Budget 2026-2027", `${fmtBudget(club.budget)} (n°${budgetRank(slug)} du Top 14)`],
    ["Manager / entraîneur", club.coach],
    ["Capitaine(s)", club.captains.join(", ")],
    ["Président", club.president],
    ["Couleurs", club.colors.label],
    ["Surnoms", club.nicknames.join(", ")],
    ["Classement 2025-2026", club.ranking2526],
    ["Coupe d'Europe 2026-2027", club.europe2627],
    ["Dernière accession en élite", club.lastPromotion],
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-gold-500/20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(900px 420px at 15% 0%, ${club.colors.primary}55, transparent 65%), radial-gradient(700px 400px at 100% 100%, ${club.colors.primary}22, transparent 60%)` }} />
        <div className="pitch-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-14 sm:flex-row sm:items-center lg:px-8 lg:py-20">
          <ClubLogo club={club} size={170} />
          <div className="animate-fade-up">
            <nav className="font-sport mb-4 text-[0.7rem] text-mist" aria-label="Fil d'Ariane">
              <Link href="/clubs" className="hover:text-gold-300">Clubs</Link> <span className="mx-1">/</span> {club.short}
            </nav>
            <h1 className="font-display text-5xl font-semibold leading-tight sm:text-6xl">{club.name}</h1>
            <p className="mt-4 max-w-2xl text-lg text-gold-200">{club.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip">{club.city}</span>
              <span className="chip">Fondé en {club.foundedYear}</span>
              <span className="chip">{club.titles} Bouclier{club.titles > 1 ? "s" : ""}</span>
              <span className="chip">{club.europe2627} 2026-27</span>
            </div>
          </div>
        </div>
        <div className="relative border-t border-gold-500/15 bg-pitch-950/60">
          <div className="scroll-hide mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-3 lg:px-8">
            {[["identite", "Identité"], ["palmares", "Palmarès"], ["histoire", "Histoire"], ["effectif", "Effectif 26-27"], ["legendes", "Hall of Fame"], ["partenaires", "Sponsors"]].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="font-sport shrink-0 rounded-full px-4 py-2 text-xs text-ivory/80 hover:bg-gold-500/10 hover:text-gold-300">
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-5 py-16 lg:px-8">
        {/* IDENTITE */}
        <section id="identite" className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionTitle kicker="Identité" title="Le club en un coup d'œil" />
            <p className="mt-6 text-base leading-relaxed text-ivory/85">{club.about}</p>
            {club.records.length > 0 && (
              <div className="mt-8 grid gap-3">
                <p className="font-sport text-xs text-gold-400">Records du club</p>
                {club.records.map((r) => (
                  <div key={r.label} className="card-lux card-static flex items-center justify-between gap-4 px-5 py-3.5">
                    <span className="text-sm text-mist">{r.label}</span>
                    <span className="text-right text-sm font-semibold text-gold-200">{r.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <dl className="card-lux card-static divide-y divide-white/5 p-2">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 px-4 py-3 text-sm sm:grid-cols-[11rem_1fr]">
                <dt className="font-sport text-[0.7rem] text-gold-400">{k}</dt>
                <dd className="text-ivory/90">{v}</dd>
              </div>
            ))}
            <div className="px-4 py-3">
              <a href={club.website} target="_blank" rel="noopener noreferrer" className="font-sport text-xs text-gold-300 hover:text-gold-200">
                Site officiel du club ↗
              </a>
            </div>
          </dl>
        </section>

        {/* STATS EFFECTIF */}
        <section>
          <SectionTitle kicker="Statistiques de l'effectif" title="Le groupe 2026-2027" />
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
            <StatTile value={current.length} label="Joueurs" hint="Effectif pro" />
            <StatTile value={avgAge} label="Âge moyen" hint="ans" />
            <StatTile value={internationals} label="Internationaux" hint="au moins 1 sélection" />
            <StatTile value={nations.size} label="Nationalités" hint={`${frenchCount} Français`} />
            <StatTile value={formed} label="Formés au club" />
          </div>
          {topCaps.length > 0 && (
            <div className="card-lux card-static mt-6 p-6">
              <p className="font-sport mb-4 text-xs text-gold-400">Les plus capés de l&apos;effectif (sélections internationales)</p>
              <ul className="divide-y divide-white/5">
                {topCaps.map((p, n) => (
                  <li key={p.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <Link href={`/joueurs/${p.id}`} className="flex items-center gap-3 hover:text-gold-300">
                      <span className="font-sport w-5 text-gold-400">{n + 1}</span>
                      {p.name}
                      <span className="text-xs text-mist">{p.nat[0] ? countryName(p.nat[0]) : ""}</span>
                    </Link>
                    <span className="font-semibold text-gold-200">{p.caps} sél.</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* PALMARES */}
        <section id="palmares">
          <SectionTitle kicker="Palmarès" title="Les trophées" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {club.honours.map((h) => (
              <div key={h.label} className={`rounded-2xl border p-5 ${TIER_STYLE[h.tier]}`}>
                <div className="flex items-start justify-between gap-4">
                  <p className="font-sport text-sm text-ivory">{h.label}</p>
                  <p className="font-display gold-text text-4xl font-bold leading-none">{h.count}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {h.years.map((y) => (
                    <span key={y} className="rounded-md bg-pitch-950/70 px-2 py-1 text-[0.7rem] text-ivory/90 ring-1 ring-white/10">
                      {y}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HISTOIRE */}
        <section id="histoire">
          <SectionTitle kicker="Histoire" title={<>Les grandes dates de <span className="gold-text italic">{club.short}</span></>} />
          <ol className="relative mt-10 space-y-8 border-l border-gold-500/30 pl-8">
            {club.timeline.map((e, n) => (
              <li key={`${e.year}-${n}`} className="relative">
                <span className="absolute -left-[2.62rem] top-1 h-4 w-4 rounded-full border-2 border-gold-400 bg-pitch-950" style={{ boxShadow: `0 0 18px ${club.colors.primary}` }} />
                <p className="font-sport text-sm text-gold-400">{e.year}</p>
                <h3 className="font-display mt-1 text-2xl font-semibold">{e.title}</h3>
                <p className="mt-2 max-w-3xl text-ivory/80">{e.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* EFFECTIF */}
        <section id="effectif">
          <SectionTitle kicker="Effectif 2026-2027" title="Les joueurs actuels">
            {current.length} joueurs de l&apos;effectif professionnel. Cliquez sur un joueur pour ouvrir sa fiche : statistiques, parcours et palmarès.
          </SectionTitle>
          <div className="mt-8">
            <SquadView club={club} players={idx} />
          </div>
        </section>

        {/* LEGENDES */}
        <section id="legendes">
          <SectionTitle kicker="Hall of Fame" title={<>Les légendes de <span className="gold-text italic">{club.short}</span></>}>
            Anciens joueurs, entraîneurs et bâtisseurs qui ont marqué l&apos;histoire du club.
          </SectionTitle>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {legends.map((p) => (
              <PlayerCard
                key={p.id}
                club={club}
                p={{
                  id: p.id, name: p.name, club: p.club, status: p.status, pos: p.pos, nat: p.nat, photo: p.photo, caps: p.caps, birth: p.birth,
                  tagline: p.tagline ?? (p.span ? `${club.short} ${p.span.from}–${p.span.to ?? "…"}` : null),
                }}
              />
            ))}
          </div>
        </section>

        {/* SPONSORS */}
        <section id="partenaires">
          <SectionTitle kicker="Équipementier & partenaires" title="Ils soutiennent le club" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="card-lux card-static p-6">
              <p className="font-sport text-xs text-gold-400">Équipementier</p>
              <p className="font-display mt-2 text-3xl font-semibold">{club.kit.brand}</p>
              <p className="mt-2 text-sm text-mist">{club.kit.note}</p>
              <span className={`chip mt-4 ${club.kit.confirmed ? "" : "!border-white/20 !text-mist"}`}>
                {club.kit.confirmed ? "Confirmé 2026-2027" : "À confirmer"}
              </span>
            </div>
            <div className="card-lux card-static p-6">
              <p className="font-sport text-xs text-gold-400">Partenaires identifiés</p>
              {club.partners.length ? (
                <ul className="mt-3 space-y-3">
                  {club.partners.map((p) => (
                    <li key={p.name}>
                      <p className="font-semibold text-ivory">{p.name}</p>
                      <p className="text-sm text-mist">{p.role}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-mist">
                  Aucun partenaire principal n&apos;a pu être confirmé de façon fiable pour 2026-2027. Consultez le site officiel du club pour la liste à jour.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* NAV CLUBS */}
        <nav className="grid gap-4 sm:grid-cols-2" aria-label="Clubs voisins">
          {[prev, next].map((c, n) => (
            <Link key={c.slug} href={`/clubs/${c.slug}`} className={`card-lux flex items-center gap-4 p-5 ${n === 1 ? "sm:flex-row-reverse sm:text-right" : ""}`}>
              <ClubLogo club={c} size={56} />
              <span>
                <span className="font-sport block text-[0.65rem] text-gold-400">{n === 0 ? "← Club précédent" : "Club suivant →"}</span>
                <span className="font-display text-xl">{c.name}</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
