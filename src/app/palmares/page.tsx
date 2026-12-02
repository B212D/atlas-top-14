import type { Metadata } from "next";
import Link from "next/link";
import { clubs } from "@/data";
import { ClubLogo, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Palmarès — Boucliers de Brennus et trophées européens",
  description: "Classement historique des titres de champion de France et des trophées européens des clubs du TOP 14 2026-2027.",
};

export default function PalmaresPage() {
  const byTitles = [...clubs].sort((a, b) => b.titles - a.titles);
  const maxT = byTitles[0].titles;
  const euro = clubs
    .map((c) => ({ c, n: c.honours.filter((h) => h.tier === "europe").reduce((a, h) => a + h.count, 0), years: c.honours.filter((h) => h.tier === "europe").flatMap((h) => h.years).sort() }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n);

  const champions = new Map<number, string>();
  for (const c of clubs) {
    const h = c.honours.find((x) => x.label.startsWith("Champion de France"));
    h?.years.forEach((y) => champions.set(y, c.slug));
  }
  const years: number[] = [];
  for (let y = 2026; y >= 1998; y--) years.push(y);

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Palmarès" title={<>Le <span className="gold-text italic">Bouclier de Brennus</span> et l&apos;Europe</>}>
        Titres de champion de France et trophées européens (Coupe d&apos;Europe / Champions Cup, Challenge Cup, Bouclier européen) des 14 clubs de la saison 2026-2027.
      </SectionTitle>

      <section className="mt-12">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Champions de France — classement des clubs du TOP 14 2026-27</h3>
        <div className="card-lux card-static space-y-3 p-6">
          {byTitles.map((c, i) => (
            <Link key={c.slug} href={`/clubs/${c.slug}`} className="group flex items-center gap-4">
              <span className="font-sport w-6 text-sm text-gold-400">{i + 1}</span>
              <ClubLogo club={c} size={38} />
              <span className="w-32 shrink-0 text-sm group-hover:text-gold-300 sm:w-44">{c.short}</span>
              <span className="relative h-3 flex-1 overflow-hidden rounded-full bg-white/10">
                <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(c.titles / maxT) * 100}%`, background: `linear-gradient(90deg, ${c.colors.primary}, ${c.colors.accent})` }} />
              </span>
              <span className="font-display gold-text w-10 text-right text-2xl font-bold">{c.titles}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Trophées européens</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {euro.map(({ c, n, years: ys }) => (
            <Link key={c.slug} href={`/clubs/${c.slug}`} className="card-lux p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ClubLogo club={c} size={44} />
                  <p className="font-display text-xl">{c.short}</p>
                </div>
                <p className="font-display gold-text text-4xl font-bold">{n}</p>
              </div>
              <p className="mt-4 text-xs text-mist">{ys.join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Frise des champions depuis 1998 (ère professionnelle)</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {years.map((y) => {
            const slug = champions.get(y);
            const c = clubs.find((x) => x.slug === slug);
            return (
              <div key={y} className={`card-lux card-static flex items-center gap-3 px-4 py-3 ${c ? "" : "opacity-60"}`}>
                <span className="font-sport w-12 text-sm text-gold-400">{y}</span>
                {c ? (
                  <Link href={`/clubs/${c.slug}`} className="flex items-center gap-3 hover:text-gold-300">
                    <ClubLogo club={c} size={32} />
                    <span className="text-sm">{c.short}</span>
                  </Link>
                ) : (
                  <span className="text-sm text-mist">Autre club</span>
                )}
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-mist">« Autre club » : champion non engagé dans le TOP 14 2026-2027.</p>
      </section>
    </div>
  );
}
