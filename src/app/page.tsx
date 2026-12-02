import Link from "next/link";
import { clubs, getClub, getClubPlayers, totalLegends, totalPlayers } from "@/data";
import { standings, STANDINGS_DATE } from "@/data/season";
import { ClubCard } from "@/components/ClubCard";
import { VoteWidget } from "@/components/VoteWidget";
import { ClubLogo, fmtBudget, PlayerPhoto, RugbyBall, SectionTitle, Shield, StatTile } from "@/components/ui";

export const revalidate = 86400;

export default function HomePage() {
  const champion = getClub("toulouse")!;
  const budgetTotal = clubs.reduce((a, c) => a + c.budget, 0);
  const brennus = clubs.reduce((a, c) => a + c.titles, 0);
  const topBudget = [...clubs].sort((a, b) => b.budget - a.budget);
  const maxBudget = topBudget[0].budget;
  const spotlight = clubs
    .map((c) => ({ club: c, p: getClubPlayers(c.slug).legends.find((l) => l.photo) }))
    .filter((x) => x.p)
    .slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pitch-lines pointer-events-none absolute inset-0" />
        <RugbyBall className="pointer-events-none absolute -right-24 top-10 h-[34rem] w-[34rem] text-gold-500/[0.06]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-24">
          <div className="animate-fade-up">
            <span className="chip">
              <Shield className="h-4 w-4" /> Saison 2026 · 2027 — 128ᵉ édition
            </span>
            <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              L&apos;encyclopédie
              <br />
              du <span className="gold-text gold-text-animated italic">TOP 14</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              Les 14 clubs de la saison 2026-2027, leurs effectifs, leurs légendes, leurs budgets, leurs sponsors et leur histoire —
              réunis dans une interface taillée pour les amoureux du Bouclier de Brennus.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/clubs" className="btn-gold">
                Explorer les clubs
              </Link>
              <Link href="/joueurs" className="btn-ghost">
                Rechercher un joueur
              </Link>
            </div>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <div className="card-lux card-static relative overflow-hidden p-8">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold-500/20 blur-3xl" />
              <p className="font-sport relative text-xs text-gold-400">Tenant du titre</p>
              <div className="relative mt-5 flex items-center gap-5">
                <ClubLogo club={champion} size={96} />
                <div>
                  <p className="font-display text-3xl font-semibold">{champion.name}</p>
                  <p className="mt-1 text-sm text-mist">Champion de France 2026 · finale face à Montpellier</p>
                </div>
              </div>
              <div className="gold-rule relative my-6" />
              <div className="relative grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="font-display gold-text text-4xl font-bold">25</p>
                  <p className="font-sport mt-1 text-[0.62rem] text-mist">Brennus</p>
                </div>
                <div>
                  <p className="font-display gold-text text-4xl font-bold">4</p>
                  <p className="font-sport mt-1 text-[0.62rem] text-mist">Titres de rang</p>
                </div>
                <div>
                  <p className="font-display gold-text text-4xl font-bold">6</p>
                  <p className="font-sport mt-1 text-[0.62rem] text-mist">Coupes d&apos;Europe</p>
                </div>
              </div>
              <Link href="/clubs/toulouse" className="font-sport relative mt-6 inline-flex items-center gap-2 text-xs text-gold-300 hover:text-gold-200">
                Voir la fiche du club →
              </Link>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="relative border-y border-gold-500/20 bg-pitch-900/60 py-5">
          <div className="flex w-max animate-marquee items-center gap-10">
            {[...clubs, ...clubs].map((c, i) => (
              <Link key={`${c.slug}-${i}`} href={`/clubs/${c.slug}`} className="flex shrink-0 items-center gap-3 opacity-80 transition hover:opacity-100">
                <ClubLogo club={c} size={44} />
                <span className="font-sport text-sm text-ivory/80">{c.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          <StatTile value="14" label="Clubs" hint="Saison 2026-2027" />
          <StatTile value={totalPlayers()} label="Joueurs" hint="Effectifs professionnels" />
          <StatTile value={totalLegends()} label="Légendes" hint="Hall of Fame des clubs" />
          <StatTile value={brennus} label="Boucliers" hint="Cumul des 14 clubs" />
          <StatTile value={`${Math.round(budgetTotal)} M€`} label="Budgets cumulés" hint="Saison 2026-2027" />
        </div>
      </section>

      {/* CLUBS */}
      <section className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
        <SectionTitle kicker="Les 14 clubs" title={<>Le plateau <span className="gold-text italic">2026-2027</span></>}>
          Du tenant du titre toulousain au promu vannetais : chaque club dispose de sa fiche complète — identité, palmarès, histoire,
          effectif, légendes et partenaires.
        </SectionTitle>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clubs.map((c) => (
            <ClubCard key={c.slug} club={c} />
          ))}
        </div>
      </section>

      {/* CLASSEMENT + VOTE */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div className="card-lux card-static p-6 sm:p-8">
          <SectionTitle kicker={`Classement au ${STANDINGS_DATE}`} title="Le haut de tableau" />
          <div className="mt-6 overflow-x-auto">
            <table className="table-lux">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Club</th>
                  <th>J</th>
                  <th>V</th>
                  <th>N</th>
                  <th>D</th>
                  <th>Pts</th>
                </tr>
              </thead>
              <tbody>
                {standings.slice(0, 8).map((r) => {
                  const c = getClub(r.club)!;
                  return (
                    <tr key={r.club}>
                      <td className="font-sport text-gold-400">{r.pos}</td>
                      <td>
                        <Link href={`/clubs/${c.slug}`} className="flex items-center gap-3 hover:text-gold-300">
                          <ClubLogo club={c} size={30} />
                          {c.short}
                        </Link>
                      </td>
                      <td>{r.played}</td>
                      <td>{r.won}</td>
                      <td>{r.drawn}</td>
                      <td>{r.lost}</td>
                      <td className="font-semibold text-gold-300">{r.pts}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Link href="/saison-2026-2027" className="font-sport mt-6 inline-flex text-xs text-gold-300 hover:text-gold-200">
            Classement complet & calendrier →
          </Link>
        </div>
        <div className="card-lux card-static p-6 sm:p-8">
          <p className="font-sport text-xs text-gold-400">Communauté</p>
          <h3 className="font-display mt-3 text-3xl font-semibold">Votre club de cœur ?</h3>
          <p className="mb-6 mt-2 text-sm text-mist">Votez et suivez en direct le classement des supporters.</p>
          <VoteWidget options={clubs.map((c) => ({ slug: c.slug, name: c.short, color: c.colors.primary }))} />
        </div>
      </section>

      {/* HALL OF FAME */}
      <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle kicker="Hall of Fame" title={<>Ils ont écrit <span className="gold-text italic">la légende</span></>}>
            Chaque club célèbre ses figures historiques : joueurs, entraîneurs, bâtisseurs.
          </SectionTitle>
          <Link href="/hall-of-fame" className="btn-ghost">
            Tout le Hall of Fame
          </Link>
        </div>
        <div className="scroll-hide mt-10 flex gap-5 overflow-x-auto pb-4">
          {spotlight.map(({ club, p }) => (
            <Link key={club.slug} href={`/joueurs/${p!.id}`} className="card-lux group w-56 shrink-0 overflow-hidden">
              <PlayerPhoto name={p!.name} photo={p!.photo} color={club.colors.primary} className="aspect-[4/5] w-full" />
              <div className="p-4">
                <p className="font-sport text-[0.65rem] text-gold-400">{club.short}</p>
                <p className="font-display mt-1 text-lg font-semibold group-hover:text-gold-300">{p!.name}</p>
                <p className="mt-1 text-xs text-mist">
                  {p!.span ? `${p!.span.from}–${p!.span.to ?? "…"}` : p!.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BUDGETS */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="card-lux card-static p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle kicker="Budgets 2026-2027" title={<>La <span className="gold-text italic">puissance financière</span></>}>
              Toulouse reste le plus riche ; Lyon et le Stade Français suivent. Perpignan ferme la marche.
            </SectionTitle>
            <Link href="/budgets" className="btn-ghost">
              Analyse détaillée
            </Link>
          </div>
          <ul className="mt-8 space-y-3">
            {topBudget.map((c) => (
              <li key={c.slug} className="flex items-center gap-4">
                <span className="w-28 shrink-0 text-sm text-ivory/90 sm:w-36">{c.short}</span>
                <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ width: `${(c.budget / maxBudget) * 100}%`, background: `linear-gradient(90deg, ${c.colors.primary}, ${c.colors.accent})` }}
                  />
                </span>
                <span className="font-sport w-20 text-right text-xs text-gold-300">{fmtBudget(c.budget)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
