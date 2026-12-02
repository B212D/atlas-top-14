"use client";

import { useMemo, useState } from "react";
import type { Club, PlayerIndexItem } from "@/lib/types";
import { PlayerCard } from "./ui";

const ORDER = ["Pilier", "Talonneur", "Deuxième ligne", "Troisième ligne", "Demi de mêlée", "Demi d'ouverture", "Centre", "Ailier", "Arrière"];
const PLURAL: Record<string, string> = {
  Pilier: "Piliers",
  Talonneur: "Talonneurs",
  "Deuxième ligne": "Deuxièmes lignes",
  "Troisième ligne": "Troisièmes lignes",
  "Demi de mêlée": "Demis de mêlée",
  "Demi d'ouverture": "Demis d'ouverture",
  Centre: "Centres",
  Ailier: "Ailiers",
  Arrière: "Arrières",
};
const FORWARDS = new Set(["Pilier", "Talonneur", "Deuxième ligne", "Troisième ligne"]);

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function SquadView({ club, players }: { club: Club; players: PlayerIndexItem[] }) {
  const [group, setGroup] = useState<"all" | "fwd" | "back">("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      players.filter((p) => {
        if (q && !norm(p.name).includes(norm(q))) return false;
        if (group === "fwd") return FORWARDS.has(p.pos ?? "");
        if (group === "back") return !FORWARDS.has(p.pos ?? "");
        return true;
      }),
    [players, group, q],
  );

  const tabs: { id: "all" | "fwd" | "back"; label: string }[] = [
    { id: "all", label: `Tous (${players.length})` },
    { id: "fwd", label: "Avants" },
    { id: "back", label: "Arrières" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setGroup(t.id)}
              className={`font-sport rounded-full border px-4 py-2 text-xs transition ${
                group === t.id ? "border-gold-400 bg-gold-500/20 text-gold-200" : "border-white/15 text-ivory/80 hover:border-gold-400/60"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher un joueur…"
          className="input-lux max-w-xs"
          aria-label="Chercher un joueur de l'effectif"
        />
      </div>
      {ORDER.map((pos) => {
        const list = filtered.filter((p) => p.pos === pos);
        if (!list.length) return null;
        return (
          <div key={pos} className="mt-10">
            <h3 className="font-sport mb-4 flex items-center gap-3 text-sm text-gold-300">
              {PLURAL[pos]} <span className="text-mist">({list.length})</span>
              <span className="h-px flex-1 bg-gold-500/20" />
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {list.map((p) => (
                <PlayerCard key={p.id} p={p} club={club} />
              ))}
            </div>
          </div>
        );
      })}
      {filtered.length === 0 && <p className="mt-10 text-mist">Aucun joueur ne correspond à votre recherche.</p>}
    </div>
  );
}
