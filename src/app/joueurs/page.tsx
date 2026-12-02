import type { Metadata } from "next";
import { clubs, playerIndex } from "@/data";
import { PlayersExplorer } from "@/components/PlayersExplorer";
import { SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Joueurs du TOP 14 — actuels et anciens",
  description: "Recherchez parmi les joueurs de l'effectif 2026-2027 et les légendes de chaque club du TOP 14 : poste, nationalité, sélections.",
};

export default function JoueursPage() {
  const players = playerIndex();
  const mini = clubs.map((c) => ({ slug: c.slug, name: c.name, short: c.short, logo: c.logo, color: c.colors.primary }));
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Annuaire" title={<>Tous les <span className="gold-text italic">joueurs</span></>}>
        Effectifs 2026-2027 et légendes des 14 clubs. Filtrez par club, poste, nationalité ou statut, puis ouvrez la fiche personnalisée.
      </SectionTitle>
      <div className="mt-10">
        <PlayersExplorer players={players} clubs={mini} />
      </div>
    </div>
  );
}
