import type { Metadata } from "next";
import { clubs } from "@/data";
import { ClubCard } from "@/components/ClubCard";
import { SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Les 14 clubs du TOP 14 2026-2027",
  description: "Fiches complètes des 14 clubs du TOP 14 pour la saison 2026-2027 : histoire, palmarès, budgets, stades.",
};

export default function ClubsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Saison 2026-2027" title={<>Les <span className="gold-text italic">14 clubs</span> du TOP 14</>}>
        12 clubs maintenus directement, Perpignan sauvé par le match d&apos;accession et Vannes promu de Pro D2. Cliquez sur un club pour
        découvrir son histoire, son effectif et ses légendes.
      </SectionTitle>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {clubs.map((c) => (
          <ClubCard key={c.slug} club={c} />
        ))}
      </div>
    </div>
  );
}
