"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PlayerIndexItem } from "@/lib/types";
import { countryName } from "@/lib/countries";
import { ClubLogo, Flag, PlayerPhoto } from "./ui";

type MiniClub = { slug: string; name: string; short: string; logo: string; color: string };

const POS = ["Pilier", "Talonneur", "Deuxième ligne", "Troisième ligne", "Demi de mêlée", "Demi d'ouverture", "Centre", "Ailier", "Arrière"];
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const PAGE = 48;

export function PlayersExplorer({ players, clubs }: { players: PlayerIndexItem[]; clubs: MiniClub[] }) {
  const [q, setQ] = useState("");
  const [club, setClub] = useState("");
  const [pos, setPos] = useState("");
  const [nat, setNat] = useState("");
  const [status, setStatus] = useState<"" | "current" | "legend">("");
  const [sort, setSort] = useState<"name" | "caps" | "age">("name");
  const [limit, setLimit] = useState(PAGE);

  const clubMap = useMemo(() => new Map(clubs.map((c) => [c.slug, c])), [clubs]);
  const nations = useMemo(() => {
    const m = new Map<string, number>();
    for (const p of players) if (p.nat[0]) m.set(p.nat[0], (m.get(p.nat[0]) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([code]) => code);
  }, [players]);

  const list = useMemo(() => {
    const nq = norm(q.trim());
    const out = players.filter((p) => {
      if (club && p.club !== club) return false;
      if (pos && p.pos !== pos) return false;
      if (nat && p.nat[0] !== nat) return false;
      if (status && p.status !== status) return false;
      if (nq && !norm(p.name).includes(nq)) return false;
      return true;
    });
    out.sort((a, b) => {
      if (sort === "caps") return (b.caps ?? -1) - (a.caps ?? -1);
      if (sort === "age") return (b.birth ?? "").localeCompare(a.birth ?? "");
      return a.name.localeCompare(b.name, "fr");
    });
    return out;
  }, [players, q, club, pos, nat, status, sort]);

  const reset = () => {
    setQ(""); setClub(""); setPos(""); setNat(""); setStatus(""); setLimit(PAGE);
  };

  return (
    <div>
      <div className="card-lux card-static grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-6">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }}
          placeholder="Rechercher un joueur…"
          className="input-lux sm:col-span-2"
          aria-label="Rechercher un joueur"
        />
        <select value={club} onChange={(e) => { setClub(e.target.value); setLimit(PAGE); }} className="input-lux" aria-label="Club">
          <option value="">Tous les clubs</option>
          {clubs.map((c) => (
            <option key={c.slug} value={c.slug}>{c.short}</option>
          ))}
        </select>
        <select value={pos} onChange={(e) => { setPos(e.target.value); setLimit(PAGE); }} className="input-lux" aria-label="Poste">
          <option value="">Tous les postes</option>
          {POS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
        <select value={nat} onChange={(e) => { setNat(e.target.value); setLimit(PAGE); }} className="input-lux" aria-label="Nationalité">
          <option value="">Toutes nationalités</option>
          {nations.map((n) => (
            <option key={n} value={n}>{countryName(n)}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value as "" | "current" | "legend"); setLimit(PAGE); }} className="input-lux" aria-label="Statut">
          <option value="">Actuels & anciens</option>
          <option value="current">Effectif 2026-2027</option>
          <option value="legend">Légendes (anciens)</option>
        </select>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-mist">
        <p>
          <span className="font-semibold text-gold-300">{list.length}</span> joueur{list.length > 1 ? "s" : ""}
        </p>
        <div className="flex items-center gap-3">
          <label className="font-sport text-[0.68rem] text-gold-400" htmlFor="sort">Trier par</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as "name" | "caps" | "age")} className="input-lux !w-auto !py-1.5">
            <option value="name">Nom</option>
            <option value="caps">Sélections</option>
            <option value="age">Plus jeunes</option>
          </select>
          <button type="button" onClick={reset} className="font-sport text-[0.68rem] text-gold-300 underline-offset-4 hover:underline">
            Réinitialiser
          </button>
        </div>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, limit).map((p) => {
          const c = clubMap.get(p.club)!;
          return (
            <li key={p.id}>
              <Link href={`/joueurs/${p.id}`} className="card-lux group flex items-center gap-4 p-3">
                <PlayerPhoto name={p.name} photo={p.photo} color={c.color} className="h-20 w-16 shrink-0 rounded-lg" sizes="64px" />
                <div className="min-w-0 flex-1">
                  <p className="font-display truncate text-lg font-semibold group-hover:text-gold-300">{p.name}</p>
                  <p className="font-sport text-[0.65rem] text-gold-400">
                    {p.pos ?? "Légende"} · {p.status === "legend" ? "Ancien" : "2026-27"}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-mist">
                    {p.nat[0] && <Flag code={p.nat[0]} />}
                    {p.caps ? `${p.caps} sél.` : c.short}
                  </p>
                </div>
                <ClubLogo club={{ logo: c.logo, name: c.name }} size={40} />
              </Link>
            </li>
          );
        })}
      </ul>
      {list.length > limit && (
        <div className="mt-8 text-center">
          <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="btn-ghost">
            Afficher plus ({list.length - limit} restants)
          </button>
        </div>
      )}
      {list.length === 0 && <p className="mt-10 text-center text-mist">Aucun joueur ne correspond à ces critères.</p>}
    </div>
  );
}
