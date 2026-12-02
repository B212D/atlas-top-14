import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ageFromBirth, allPlayers, formatBirth, getClub, getClubPlayers, getPlayer } from "@/data";
import { countryName } from "@/lib/countries";
import { ClubLogo, Flag, PlayerCard, PlayerPhoto, StatTile } from "@/components/ui";

export const revalidate = 86400;

export function generateStaticParams() {
  return allPlayers().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = getPlayer(id);
  if (!p) return {};
  const club = getClub(p.club);
  return {
    title: `${p.name} — fiche joueur ${club?.short ?? ""}`,
    description: `${p.name}${p.pos ? `, ${p.pos.toLowerCase()}` : ""} ${club ? `(${club.name})` : ""} : statistiques, parcours, palmarès et biographie.`,
  };
}

export default async function PlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = getPlayer(id);
  if (!p) notFound();
  const club = getClub(p.club)!;
  const age = ageFromBirth(p.birth);
  const isLegend = p.status === "legend";

  const careerWithMatches = p.career.filter((c) => c.matches);
  const totalMatches = careerWithMatches.reduce((a, c) => a + (c.matches ?? 0), 0);
  const totalPoints = careerWithMatches.reduce((a, c) => a + (c.points ?? 0), 0);
  const maxMatches = Math.max(1, ...careerWithMatches.map((c) => c.matches ?? 0));
  const intl = p.national.find((n) => /xv|^france$|angleterre|argentine|irlande|écosse|galles|italie|géorgie|fidji|samoa|zélande|afrique|australie|tonga|roumanie|espagne|uruguay|namibie|japon|états/i.test(n.team) && !/sept|-2\d|-18|u20|moins/i.test(n.team));
  const caps = p.caps ?? intl?.caps ?? null;
  const capPts = p.capPts ?? intl?.points ?? null;

  const facts: [string, string | null][] = [
    ["Nom complet", p.fullName && p.fullName !== p.name ? p.fullName : null],
    ["Né le", p.birth ? `${formatBirth(p.birth)}${age !== null ? ` (${age} ans)` : ""}` : null],
    ["Lieu de naissance", p.birthPlace],
    ["Taille", p.heightCm ? `${(p.heightCm / 100).toFixed(2).replace(".", ",")} m` : null],
    ["Poste", p.positionLabel ?? p.pos],
    ["Nationalité sportive", p.nat.length ? p.nat.map(countryName).join(" · ") : null],
    ["Surnom", p.nickname],
    ["Club précédent", p.formed ? "Formé au club" : p.prevClub ? `${p.prevClub}${p.loan ? " (prêt)" : ""}` : null],
    ["Arrivée au club", p.arrival ? String(p.arrival) : null],
  ];

  const mates = isLegend
    ? getClubPlayers(p.club).legends.filter((x) => x.id !== p.id).slice(0, 4)
    : getClubPlayers(p.club).current.filter((x) => x.id !== p.id && x.pos === p.pos).slice(0, 4);

  const hasStats = caps !== null || p.span || totalMatches > 0;

  return (
    <>
      <section className="relative overflow-hidden border-b border-gold-500/20">
        <div className="absolute inset-0" style={{ background: `radial-gradient(900px 480px at 10% 0%, ${club.colors.primary}66, transparent 65%)` }} />
        <div className="pitch-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[320px_1fr] lg:px-8 lg:py-20">
          <div className="animate-fade-up">
            <div className="card-lux card-static overflow-hidden p-2">
              <PlayerPhoto name={p.name} photo={p.photo} color={club.colors.primary} className="aspect-[4/5] w-full rounded-xl" priority sizes="320px" />
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <nav className="font-sport mb-4 text-[0.7rem] text-mist" aria-label="Fil d'Ariane">
              <Link href="/joueurs" className="hover:text-gold-300">Joueurs</Link> <span className="mx-1">/</span>{" "}
              <Link href={`/clubs/${club.slug}`} className="hover:text-gold-300">{club.short}</Link>
            </nav>
            <div className="flex flex-wrap gap-2">
              <span className="chip">{p.pos ?? "Personnalité"}</span>
              <span className="chip">{isLegend ? "Hall of Fame" : "Effectif 2026-2027"}</span>
              {p.loan && <span className="chip">En prêt</span>}
            </div>
            <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.05] sm:text-6xl">{p.name}</h1>
            {(p.tagline || p.span) && (
              <p className="mt-3 text-lg text-gold-200">
                {p.tagline ?? `${club.name} · ${p.span!.from}–${p.span!.to ?? "aujourd'hui"}`}
              </p>
            )}
            <div className="mt-5 flex items-center gap-3">
              {p.nat.map((n) => (
                <span key={n} className="flex items-center gap-2 text-sm text-ivory/90">
                  <Flag code={n} /> {countryName(n)}
                </span>
              ))}
            </div>
            <Link href={`/clubs/${club.slug}`} className="card-lux mt-8 inline-flex items-center gap-4 px-5 py-3.5">
              <ClubLogo club={club} size={52} />
              <span>
                <span className="font-sport block text-[0.62rem] text-gold-400">{isLegend ? "Club de légende" : "Club actuel"}</span>
                <span className="font-display text-xl">{club.name}</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-5 py-16 lg:px-8">
        {/* STATS */}
        {hasStats && (
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">Statistiques</h2>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {caps !== null && <StatTile value={caps} label="Sélections" hint={capPts !== null ? `${capPts} pts en sélection` : undefined} />}
              {p.span?.matches ? <StatTile value={p.span.matches} label={`Matchs ${club.short}`} hint={p.span.points ? `${p.span.points} points` : undefined} /> : null}
              {p.span && <StatTile value={isLegend ? `${p.span.from}–${p.span.to ?? "…"}` : `Depuis ${p.span.from}`} label="Au club" hint={p.span.to ? `${p.span.to - p.span.from + 1} saisons env.` : undefined} />}
              {totalMatches > 0 && <StatTile value={totalMatches} label="Matchs en carrière pro" hint={totalPoints ? `${totalPoints} points` : undefined} />}
              {age !== null && !isLegend && <StatTile value={age} label="Âge" hint="ans" />}
              {p.heightCm && <StatTile value={`${(p.heightCm / 100).toFixed(2).replace(".", ",")} m`} label="Taille" />}
            </div>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* FICHE */}
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">Fiche d&apos;identité</h2>
            <dl className="card-lux card-static divide-y divide-white/5 p-2">
              {facts
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 px-4 py-3 text-sm">
                    <dt className="font-sport text-[0.7rem] text-gold-400">{k}</dt>
                    <dd className="text-ivory/90">{v}</dd>
                  </div>
                ))}
            </dl>
            {p.wiki && (
              <a
                href={`https://fr.wikipedia.org/wiki/${encodeURIComponent(p.wiki.replace(/ /g, "_"))}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sport mt-4 inline-block text-xs text-gold-300 hover:text-gold-200"
              >
                Fiche complète sur Wikipédia ↗
              </a>
            )}
          </section>

          {/* BIO */}
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">Biographie</h2>
            <div className="card-lux card-static space-y-4 p-6 text-base leading-relaxed text-ivory/85">
              {p.intro ? (
                p.intro.split("\n\n").map((para, i) => <p key={i}>{para}</p>)
              ) : (
                <p className="text-mist">
                  Biographie détaillée à venir. {p.name} évolue {isLegend ? "dans l'histoire du" : "dans l'effectif 2026-2027 du"} {club.name}
                  {p.prevClub ? `, après un passage par ${p.prevClub}` : ""}.
                </p>
              )}
            </div>
          </section>
        </div>

        {/* PARCOURS */}
        {p.career.length > 0 && (
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">Parcours en club</h2>
            <div className="card-lux card-static overflow-x-auto p-4">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th>Saisons</th>
                    <th>Club</th>
                    <th className="text-right">Matchs</th>
                    <th className="text-right">Points</th>
                    <th className="hidden w-1/3 sm:table-cell">Répartition</th>
                  </tr>
                </thead>
                <tbody>
                  {p.career.map((c, i) => (
                    <tr key={i}>
                      <td className="whitespace-nowrap text-gold-300">{c.season || "—"}</td>
                      <td>{c.club || "—"}</td>
                      <td className="text-right">{c.matches ?? "—"}</td>
                      <td className="text-right">{c.points ?? "—"}</td>
                      <td className="hidden sm:table-cell">
                        {c.matches ? (
                          <span className="block h-2 rounded-full bg-white/10">
                            <span className="block h-2 rounded-full" style={{ width: `${(c.matches / maxMatches) * 100}%`, background: `linear-gradient(90deg, ${club.colors.primary}, ${club.colors.accent})` }} />
                          </span>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* SELECTIONS */}
        {p.national.length > 0 && (
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">En équipe nationale</h2>
            <div className="card-lux card-static overflow-x-auto p-4">
              <table className="table-lux">
                <thead>
                  <tr>
                    <th>Années</th>
                    <th>Équipe</th>
                    <th className="text-right">Sélections</th>
                    <th className="text-right">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {p.national.map((n, i) => (
                    <tr key={i}>
                      <td className="whitespace-nowrap text-gold-300">{n.years}</td>
                      <td>{n.team || "Sélection"}</td>
                      <td className="text-right">{n.caps ?? "—"}</td>
                      <td className="text-right">{n.points ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* PALMARES */}
        <section>
          <h2 className="font-sport mb-6 text-sm text-gold-400">Palmarès</h2>
          {p.palmares.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {p.palmares.map((g, gi) => (
                <div key={gi} className="card-lux card-static p-6">
                  <h3 className="font-display gold-text text-2xl font-semibold">{g.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                    {g.items.map((it, ii) => (
                      <li key={ii} className={`flex gap-3 ${it.l > 0 ? "ml-5 text-mist" : ""}`}>
                        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        <span className={it.h ? "font-semibold text-ivory" : ""}>{it.t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-lux card-static p-6 text-mist">
              Le palmarès de {p.name} n&apos;est pas encore documenté dans notre base : la fiche sera complétée au fil des mises à jour.
            </div>
          )}
        </section>

        {/* COEQUIPIERS */}
        {mates.length > 0 && (
          <section>
            <h2 className="font-sport mb-6 text-sm text-gold-400">{isLegend ? `Autres légendes de ${club.short}` : `Au même poste chez ${club.short}`}</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {mates.map((m) => (
                <PlayerCard
                  key={m.id}
                  club={club}
                  p={{ id: m.id, name: m.name, club: m.club, status: m.status, pos: m.pos, nat: m.nat, photo: m.photo, caps: m.caps, birth: m.birth, tagline: m.tagline ?? null }}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
