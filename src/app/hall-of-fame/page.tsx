import type { Metadata } from "next";
import Link from "next/link";
import { clubs, getClubPlayers } from "@/data";
import { ClubLogo, PlayerCard, SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hall of Fame — les légendes de chaque club du TOP 14",
  description: "Les anciens joueurs, entraîneurs et bâtisseurs qui ont marqué l'histoire des 14 clubs du TOP 14.",
};

export default function HallOfFamePage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <SectionTitle kicker="Hall of Fame" title={<>Les <span className="gold-text italic">légendes</span> du TOP 14</>}>
        Un panthéon par club : des figures historiques sélectionnées parmi les joueurs et personnalités documentés. Chaque carte ouvre la fiche
        complète (parcours, palmarès, biographie).
      </SectionTitle>
      <div className="scroll-hide mt-8 flex gap-2 overflow-x-auto pb-2">
        {clubs.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className="chip shrink-0 hover:bg-gold-500/15">
            {c.short}
          </a>
        ))}
      </div>
      <div className="mt-12 space-y-20">
        {clubs.map((club) => {
          const { legends } = getClubPlayers(club.slug);
          return (
            <section key={club.slug} id={club.slug}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <ClubLogo club={club} size={64} />
                  <div>
                    <h2 className="font-display text-3xl font-semibold">{club.name}</h2>
                    <p className="text-sm text-mist">{legends.length} légendes · {club.titles} Bouclier{club.titles > 1 ? "s" : ""}</p>
                  </div>
                </div>
                <Link href={`/clubs/${club.slug}`} className="font-sport text-xs text-gold-300 hover:text-gold-200">
                  Fiche du club →
                </Link>
              </div>
              <div className="gold-rule my-6 opacity-60" />
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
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
          );
        })}
      </div>
    </div>
  );
}
