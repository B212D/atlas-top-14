import Link from "next/link";
import type { Club } from "@/lib/types";
import { ClubLogo, fmtBudget } from "./ui";

export function ClubCard({ club }: { club: Club }) {
  return (
    <Link href={`/clubs/${club.slug}`} className="card-lux group relative block overflow-hidden p-6">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: club.colors.primary }}
      />
      <div className="relative flex items-start justify-between gap-4">
        <ClubLogo club={club} size={84} />
        <div className="text-right">
          <p className="font-display gold-text text-4xl font-bold leading-none">{club.titles}</p>
          <p className="font-sport mt-1 text-[0.62rem] text-mist">Bouclier{club.titles > 1 ? "s" : ""}</p>
        </div>
      </div>
      <h3 className="font-display relative mt-5 text-2xl font-semibold text-ivory transition-colors group-hover:text-gold-300">{club.name}</h3>
      <p className="relative mt-1 text-sm text-mist">
        {club.city} · {club.region}
      </p>
      <div className="gold-rule relative my-4 opacity-60" />
      <dl className="relative grid grid-cols-2 gap-y-2 text-xs">
        <dt className="font-sport text-gold-400">Budget</dt>
        <dd className="text-right text-ivory">{fmtBudget(club.budget)}</dd>
        <dt className="font-sport text-gold-400">Manager</dt>
        <dd className="text-right text-ivory">{club.coach}</dd>
        <dt className="font-sport text-gold-400">Stade</dt>
        <dd className="text-right text-ivory">{club.stadium.name}</dd>
      </dl>
      <span className="font-sport relative mt-5 inline-flex items-center gap-2 text-[0.7rem] text-gold-300">
        Découvrir le club <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
