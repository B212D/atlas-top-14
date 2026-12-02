import Link from "next/link";
import { NAV } from "./Header";
import { Shield } from "./ui";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold-500/20 bg-pitch-950/90">
      <div className="gold-rule" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Shield className="h-10 w-10" />
            <p className="font-display text-2xl font-semibold">Atlas du TOP 14</p>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">
            L'encyclopédie premium des 14 clubs du TOP 14 pour la saison 2026-2027 : effectifs, légendes, budgets, sponsors, palmarès et histoire.
          </p>
          <p className="mt-6 text-sm text-ivory/90">
            Créé par <span className="font-semibold text-gold-300">14SD006 Bruno</span>
          </p>
          <a href="mailto:bruno312design@gmail.com" className="text-sm text-gold-400 underline-offset-4 hover:underline">
            bruno312design@gmail.com
          </a>
        </div>
        <div>
          <p className="font-sport mb-4 text-xs text-gold-400">Explorer</p>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ivory/80 transition-colors hover:text-gold-300">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-sport mb-4 text-xs text-gold-400">À savoir</p>
          <ul className="space-y-2.5 text-sm text-mist">
            <li>
              <Link href="/a-propos" className="text-ivory/80 hover:text-gold-300">
                À propos, sources & contact
              </Link>
            </li>
            <li>Données vérifiées pour la saison 2026-2027 (décembre 2026)</li>
            <li>Logos et marques : propriété de leurs clubs respectifs</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-mist">
        © 2026 Atlas du TOP 14 — Conçu par 14SD006 Bruno · Site non officiel, non affilié à la LNR ni aux clubs.
      </div>
    </footer>
  );
}
