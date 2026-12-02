import type { Metadata } from "next";
import Link from "next/link";
import { clubs, getClub } from "@/data";
import { seasonFacts, standings, STANDINGS_DATE } from "@/data/season";
import { ClubLogo, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Saison 2026-2027 — classement, format et dates clés du TOP 14",
  description: "Classement du TOP 14 2026-2027, format de la compétition, promus, relégué et dates de la phase finale.",
};

const zone = (pos: number) =>
  pos <= 2 ? "border-l-4 border-gold-400" : pos <= 6 ? "border-l-4 border-emerald-400/70" : pos === 13 ? "border-l-4 border-amber-500/70" : pos === 14 ? "border-l-4 border-rose-500/80" : "border-l-4 border-transparent";

export default function SeasonPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="128ᵉ édition" title={<>Saison <span className="gold-text italic">2026-2027</span></>}>
        Quatorze clubs, 26 journées et une finale au Stade de France le 26 juin 2027. Voici le classement, le format et les dates clés.
      </SectionTitle>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <section className="card-lux card-static overflow-x-auto p-5 sm:p-7">
          <h3 className="font-sport mb-1 text-sm text-gold-400">Classement au {STANDINGS_DATE}</h3>
          <p className="mb-5 text-xs text-mist">10 journées disputées — source Wikipédia, mise à jour du 29 novembre 2026. Le classement évolue à chaque journée.</p>
          <table className="table-lux">
            <thead>
              <tr>
                <th>#</th><th>Club</th><th className="text-right">J</th><th className="text-right">V</th><th className="text-right">N</th><th className="text-right">D</th>
                <th className="text-right">PP</th><th className="text-right">PC</th><th className="text-right">Diff</th><th className="text-right">BO</th><th className="text-right">BD</th><th className="text-right">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((r) => {
                const c = getClub(r.club)!;
                const diff = r.pf - r.pa;
                return (
                  <tr key={r.club} className={zone(r.pos)}>
                    <td className="font-sport text-gold-400">{r.pos}</td>
                    <td>
                      <Link href={`/clubs/${c.slug}`} className="flex items-center gap-3 whitespace-nowrap hover:text-gold-300">
                        <ClubLogo club={c} size={30} /> {c.short}
                      </Link>
                    </td>
                    <td className="text-right">{r.played}</td><td className="text-right">{r.won}</td><td className="text-right">{r.drawn}</td><td className="text-right">{r.lost}</td>
                    <td className="text-right">{r.pf}</td><td className="text-right">{r.pa}</td>
                    <td className={`text-right ${diff >= 0 ? "text-emerald-300" : "text-rose-300"}`}>{diff > 0 ? `+${diff}` : diff}</td>
                    <td className="text-right">{r.bo}</td><td className="text-right">{r.bd}</td>
                    <td className="text-right font-semibold text-gold-300">{r.pts}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-mist">
            <li><span className="mr-2 inline-block h-3 w-1 bg-gold-400 align-middle" />1ᵉʳ-2ᵉ : demi-finales</li>
            <li><span className="mr-2 inline-block h-3 w-1 bg-emerald-400/70 align-middle" />3ᵉ-6ᵉ : barrages</li>
            <li><span className="mr-2 inline-block h-3 w-1 bg-amber-500/70 align-middle" />13ᵉ : match d&apos;accession</li>
            <li><span className="mr-2 inline-block h-3 w-1 bg-rose-500/80 align-middle" />14ᵉ : relégation</li>
          </ul>
        </section>

        <section className="space-y-6">
          <div className="card-lux card-static p-6">
            <h3 className="font-sport mb-4 text-sm text-gold-400">Dates clés & format</h3>
            <dl className="divide-y divide-white/5">
              {seasonFacts.map((f) => (
                <div key={f.label} className="py-3 text-sm">
                  <dt className="font-sport text-[0.68rem] text-gold-400">{f.label}</dt>
                  <dd className="mt-1 text-ivory/90">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      <section className="mt-16">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Qui joue où en Europe en 2026-2027 ?</h3>
        <div className="grid gap-5 md:grid-cols-2">
          {(["Champions Cup", "Challenge Cup"] as const).map((cup) => (
            <div key={cup} className="card-lux card-static p-6">
              <p className="font-display text-2xl font-semibold">{cup}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {clubs.filter((c) => c.europe2627 === cup).map((c) => (
                  <Link key={c.slug} href={`/clubs/${c.slug}`} className="flex items-center gap-2 rounded-full border border-gold-500/30 py-1 pl-1 pr-3 text-sm hover:border-gold-400">
                    <ClubLogo club={c} size={30} /> {c.short}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
