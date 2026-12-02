import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Club, PlayerIndexItem } from "@/lib/types";
import { country } from "@/lib/countries";

export function RugbyBall({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <ellipse cx="32" cy="32" rx="28" ry="17" transform="rotate(-35 32 32)" stroke="currentColor" strokeWidth="3" />
      <path d="M17 46 47 18" stroke="currentColor" strokeWidth="2.5" />
      <path d="M26 31l5 5m-1-9 5 5m-11 0 5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Shield({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="gshield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e7b4" />
          <stop offset="0.5" stopColor="#c9a24b" />
          <stop offset="1" stopColor="#8f6a1d" />
        </linearGradient>
      </defs>
      <path d="M32 3 59 12v24c0 16-11 27-27 33C16 63 5 52 5 36V12L32 3Z" fill="url(#gshield)" />
      <path d="M32 9 53 16v20c0 12-8 21-21 26C19 57 11 48 11 36V16L32 9Z" fill="#08130d" />
      <ellipse cx="32" cy="36" rx="14" ry="8.5" transform="rotate(-35 32 36)" stroke="#e0bd5c" strokeWidth="2.2" fill="none" />
      <path d="M24 44 40 28" stroke="#e0bd5c" strokeWidth="2" />
    </svg>
  );
}

export function SectionTitle({
  kicker,
  title,
  children,
  align = "left",
}: {
  kicker?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {kicker && (
        <p className={`font-sport mb-3 flex items-center gap-3 text-xs text-gold-400 ${align === "center" ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-gold-500/70" />
          {kicker}
          {align === "center" && <span className="h-px w-8 bg-gold-500/70" />}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">{title}</h2>
      {children && <p className={`mt-4 max-w-2xl text-base leading-relaxed text-mist ${align === "center" ? "mx-auto" : ""}`}>{children}</p>}
    </div>
  );
}

export function ClubLogo({
  club,
  size = 64,
  className = "",
}: {
  club: Pick<Club, "logo" | "name">;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`logo-plate relative inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={club.logo}
        alt={`Logo ${club.name}`}
        width={Math.round(size * 0.72)}
        height={Math.round(size * 0.72)}
        className="object-contain"
        style={{ width: size * 0.72, height: size * 0.72 }}
        loading="lazy"
      />
    </span>
  );
}

export function Flag({ code, className = "" }: { code: string; className?: string }) {
  const c = country(code);
  if (!c.iso) {
    return <span className={`font-sport text-[0.6rem] text-mist ${className}`}>{code}</span>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/flags/${c.iso}.svg`}
      alt={c.name}
      title={c.name}
      width={22}
      height={16}
      loading="lazy"
      className={`inline-block h-4 w-[22px] rounded-[3px] object-cover ring-1 ring-white/20 ${className}`}
    />
  );
}

export function initials(name: string): string {
  const parts = name.replace(/\(.*\)/, "").trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export function PlayerPhoto({
  name,
  photo,
  color = "#c9a24b",
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 50vw, 240px",
}: {
  name: string;
  photo: string | null;
  color?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-pitch-800 ${className}`}>
        <Image src={photo} alt={name} fill sizes={sizes} className="object-cover object-top" priority={priority} />
      </div>
    );
  }
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(145deg, ${color}55, #08130d 70%)` }}
    >
      <RugbyBall className="absolute -bottom-4 -right-4 h-24 w-24 text-white/5" />
      <span className="font-display text-4xl font-semibold text-ivory/80">{initials(name)}</span>
    </div>
  );
}

export function PlayerCard({
  p,
  club,
  showClub = false,
}: {
  p: PlayerIndexItem;
  club: Club;
  showClub?: boolean;
}) {
  return (
    <Link href={`/joueurs/${p.id}`} className="card-lux group block overflow-hidden">
      <div className="relative">
        <PlayerPhoto name={p.name} photo={p.photo} color={club.colors.primary} className="aspect-[4/5] w-full" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-pitch-950 via-pitch-950/60 to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-1">
          {p.nat.slice(0, 2).map((n) => (
            <Flag key={n} code={n} />
          ))}
        </div>
        {p.status === "legend" && (
          <span className="chip absolute right-3 top-3 !py-0.5 !text-[0.6rem]">Légende</span>
        )}
        {showClub && (
          <span className="absolute bottom-3 right-3">
            <ClubLogo club={club} size={34} />
          </span>
        )}
      </div>
      <div className="p-4 pt-2">
        <p className="font-sport text-[0.68rem] text-gold-400">{p.pos ?? "Joueur"}</p>
        <p className="font-display mt-1 text-lg font-semibold leading-snug text-ivory transition-colors group-hover:text-gold-300">{p.name}</p>
        <p className="mt-1 text-xs text-mist">
          {p.tagline ? p.tagline : p.caps ? `${p.caps} sélection${p.caps > 1 ? "s" : ""}` : club.short}
        </p>
      </div>
    </Link>
  );
}

export function StatTile({ value, label, hint }: { value: ReactNode; label: string; hint?: string }) {
  return (
    <div className="card-lux card-static p-5 text-center">
      <p className="font-display gold-text text-4xl font-bold sm:text-5xl">{value}</p>
      <p className="font-sport mt-2 text-xs text-ivory/90">{label}</p>
      {hint && <p className="mt-1 text-xs text-mist">{hint}</p>}
    </div>
  );
}

export function fmtBudget(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " M€";
}
