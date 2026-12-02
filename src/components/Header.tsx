import Link from "next/link";
import { Shield } from "./ui";

export const NAV = [
  { href: "/clubs", label: "Clubs" },
  { href: "/joueurs", label: "Joueurs" },
  { href: "/hall-of-fame", label: "Hall of Fame" },
  { href: "/palmares", label: "Palmarès" },
  { href: "/budgets", label: "Budgets" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/saison-2026-2027", label: "Saison 26-27" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold-500/20 bg-pitch-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Atlas du TOP 14 — accueil">
          <Shield className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <span className="leading-none">
            <span className="font-display block text-xl font-semibold tracking-wide text-ivory">Atlas du TOP 14</span>
            <span className="font-sport block pt-1 text-[0.62rem] text-gold-400">Saison 2026 · 2027</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-sport rounded-full px-3.5 py-2 text-[0.78rem] text-ivory/80 transition-colors hover:bg-gold-500/10 hover:text-gold-300"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <details className="group relative lg:hidden">
          <summary className="font-sport flex cursor-pointer list-none items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-xs text-gold-300 [&::-webkit-details-marker]:hidden">
            Menu
            <span className="block h-2 w-2 rotate-45 border-b-2 border-r-2 border-gold-400 transition-transform group-open:-rotate-[135deg]" />
          </summary>
          <div className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-gold-500/25 bg-pitch-900/95 p-3 shadow-2xl backdrop-blur-xl">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="font-sport block rounded-xl px-4 py-3 text-sm text-ivory/90 hover:bg-gold-500/10 hover:text-gold-300">
                {n.label}
              </Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
