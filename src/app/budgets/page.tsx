import type { Metadata } from "next";
import Link from "next/link";
import { budgetRank, clubs } from "@/data";
import { ClubLogo, fmtBudget, SectionTitle, StatTile } from "@/components/ui";

export const metadata: Metadata = {
  title: "Budgets 2026-2027 des clubs du TOP 14",
  description: "Classement des budgets des 14 clubs du TOP 14 pour la saison 2026-2027, comparé aux résultats 2025-2026.",
};

// Classement final 2025-2026 (Wikipédia). Vannes évoluait en Pro D2 (champion).
const RANK_2526: Record<string, number | null> = {
  toulouse: 1, montpellier: 2, "stade-francais": 3, pau: 4, racing: 5, "la-rochelle": 6, clermont: 7, bordeaux: 8,
  toulon: 9, castres: 10, lyon: 11, bayonne: 12, perpignan: 13, vannes: null,
};

export default function BudgetsPage() {
  const sorted = [...clubs].sort((a, b) => b.budget - a.budget);
  const total = clubs.reduce((a, c) => a + c.budget, 0);
  const avg = total / clubs.length;
  const max = sorted[0];
  const min = sorted[sorted.length - 1];
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Budgets 2026-2027" title={<>L&apos;argent du <span className="gold-text italic">rugby français</span></>}>
        Budgets prévisionnels des 14 clubs pour la saison 2026-2027 (source : classement L&apos;Équipe, repris par Wikipédia). Les écarts avec le
        classement sportif 2025-2026 montrent les clubs qui performent au-dessus (ou en dessous) de leurs moyens.
      </SectionTitle>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile value={`${total.toFixed(1).replace(".", ",")} M€`} label="Budget cumulé" />
        <StatTile value={`${avg.toFixed(1).replace(".", ",")} M€`} label="Budget moyen" />
        <StatTile value={fmtBudget(max.budget)} label="Plus gros budget" hint={max.name} />
        <StatTile value={`× ${(max.budget / min.budget).toFixed(1).replace(".", ",")}`} label="Écart max / min" hint={`${max.short} vs ${min.short}`} />
      </div>

      <div className="card-lux card-static mt-10 space-y-3.5 p-6 sm:p-8">
        {sorted.map((c, i) => (
          <Link key={c.slug} href={`/clubs/${c.slug}`} className="group flex items-center gap-4">
            <span className="font-sport w-6 text-sm text-gold-400">{i + 1}</span>
            <ClubLogo club={c} size={38} />
            <span className="w-28 shrink-0 text-sm group-hover:text-gold-300 sm:w-40">{c.short}</span>
            <span className="relative h-4 flex-1 overflow-hidden rounded-full bg-white/10">
              <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(c.budget / max.budget) * 100}%`, background: `linear-gradient(90deg, ${c.colors.primary}, ${c.colors.accent})` }} />
            </span>
            <span className="font-sport w-20 text-right text-sm text-gold-300">{fmtBudget(c.budget)}</span>
          </Link>
        ))}
      </div>

      <h3 className="font-sport mb-5 mt-16 text-sm text-gold-400">Budget vs résultats 2025-2026</h3>
      <div className="card-lux card-static overflow-x-auto p-4">
        <table className="table-lux">
          <thead>
            <tr>
              <th>Club</th>
              <th className="text-right">Budget</th>
              <th className="text-right">Rang budget</th>
              <th className="text-right">Classement 2025-26</th>
              <th className="text-right">Performance</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => {
              const br = budgetRank(c.slug);
              const r = RANK_2526[c.slug];
              const diff = r ? br - r : null;
              return (
                <tr key={c.slug}>
                  <td>
                    <Link href={`/clubs/${c.slug}`} className="flex items-center gap-3 hover:text-gold-300">
                      <ClubLogo club={c} size={28} /> {c.short}
                    </Link>
                  </td>
                  <td className="text-right">{fmtBudget(c.budget)}</td>
                  <td className="text-right">{br}ᵉ</td>
                  <td className="text-right">{r ? `${r}ᵉ` : "Champion Pro D2"}</td>
                  <td className="text-right">
                    {diff === null ? (
                      <span className="text-mist">—</span>
                    ) : diff > 0 ? (
                      <span className="text-emerald-300">▲ +{diff} place{diff > 1 ? "s" : ""}</span>
                    ) : diff < 0 ? (
                      <span className="text-rose-300">▼ {diff} place{diff < -1 ? "s" : ""}</span>
                    ) : (
                      <span className="text-mist">= conforme</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-mist">
        Performance = rang budgétaire moins classement final 2025-2026 (positif : le club a fini mieux que son rang budgétaire). Les budgets
        sont des prévisions et peuvent être révisés en cours de saison.
      </p>
    </div>
  );
}
