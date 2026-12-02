import type { Metadata } from "next";
import Link from "next/link";
import { clubs } from "@/data";
import { ClubLogo, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sponsors et équipementiers du TOP 14 2026-2027",
  description: "Équipementiers 2026-2027 et partenaires identifiés des 14 clubs du TOP 14.",
};

export default function SponsorsPage() {
  const brands = new Map<string, { slug: string; ok: boolean }[]>();
  for (const c of clubs) {
    const arr = brands.get(c.kit.brand) ?? [];
    arr.push({ slug: c.slug, ok: c.kit.confirmed });
    brands.set(c.kit.brand, arr);
  }
  const brandList = [...brands.entries()].sort((a, b) => b[1].length - a[1].length);
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Partenaires" title={<>Sponsors & <span className="gold-text italic">équipementiers</span></>}>
        Équipementiers de la saison 2026-2027 (vérifiés auprès de la presse, des boutiques officielles et des clubs) et partenaires identifiés.
        Les contrats évoluent : les mentions « à confirmer » signalent une information non vérifiée pour la saison en cours.
      </SectionTitle>

      <h3 className="font-sport mb-5 mt-12 text-sm text-gold-400">Qui habille le TOP 14 ?</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {brandList.map(([brand, list]) => (
          <div key={brand} className="card-lux card-static p-5">
            <div className="flex items-center justify-between">
              <p className="font-display text-3xl font-semibold">{brand}</p>
              <p className="font-display gold-text text-4xl font-bold">{list.length}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {list.map(({ slug, ok }) => {
                const c = clubs.find((x) => x.slug === slug)!;
                return (
                  <Link key={slug} href={`/clubs/${slug}`} title={ok ? "Confirmé 2026-27" : "À confirmer"} className={`flex items-center gap-2 rounded-full border px-2 py-1 pr-3 text-xs ${ok ? "border-gold-500/40" : "border-white/15 text-mist"}`}>
                    <ClubLogo club={c} size={26} /> {c.short}
                    {!ok && <span aria-hidden>*</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-mist">* équipementier historique ou annoncé avant 2026, à confirmer.</p>

      <h3 className="font-sport mb-5 mt-16 text-sm text-gold-400">Partenaires par club</h3>
      <div className="grid gap-5 md:grid-cols-2">
        {clubs.map((c) => (
          <div key={c.slug} className="card-lux card-static p-6">
            <Link href={`/clubs/${c.slug}`} className="flex items-center gap-4 hover:text-gold-300">
              <ClubLogo club={c} size={54} />
              <div>
                <p className="font-display text-2xl font-semibold">{c.name}</p>
                <p className="font-sport text-[0.68rem] text-gold-400">
                  Équipementier : {c.kit.brand} {c.kit.confirmed ? "✓" : "*"}
                </p>
              </div>
            </Link>
            <div className="gold-rule my-4 opacity-50" />
            {c.partners.length ? (
              <ul className="space-y-2.5 text-sm">
                {c.partners.map((p) => (
                  <li key={p.name} className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-semibold">{p.name}</span>
                    <span className="text-mist">{p.role}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mist">Partenaires principaux non confirmés de façon fiable — voir le site officiel du club.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
