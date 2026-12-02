"use client";

import { useCallback, useEffect, useState } from "react";

type Opt = { slug: string; name: string; color: string };

export function VoteWidget({ options }: { options: Opt[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [voted, setVoted] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("loading");

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/votes", { cache: "no-store" });
      if (!r.ok) throw new Error();
      const j = (await r.json()) as { counts: Record<string, number> };
      setCounts(j.counts);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVoted(localStorage.getItem("top14-vote"));
    load();
  }, [load]);

  async function vote(slug: string) {
    if (voted) return;
    setVoted(slug);
    localStorage.setItem("top14-vote", slug);
    setCounts((c) => ({ ...c, [slug]: (c[slug] ?? 0) + 1 }));
    try {
      const r = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ club: slug }),
      });
      if (!r.ok) throw new Error();
      load();
    } catch {
      setStatus("error");
    }
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...Object.values(counts));
  const sorted = [...options].sort((a, b) => (counts[b.slug] ?? 0) - (counts[a.slug] ?? 0));

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.slug}
            type="button"
            onClick={() => vote(o.slug)}
            disabled={!!voted}
            className={`font-sport rounded-full border px-3.5 py-2 text-[0.7rem] transition ${
              voted === o.slug
                ? "border-gold-400 bg-gold-500/20 text-gold-200"
                : "border-white/15 text-ivory/85 hover:border-gold-400/70 hover:text-gold-300 disabled:opacity-50"
            }`}
          >
            {o.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-xs text-mist">
        {voted ? "Merci pour votre vote ! " : "Un vote par navigateur. "}
        {status === "error" ? "Les votes sont temporairement indisponibles." : `${total} vote${total > 1 ? "s" : ""} au total.`}
      </p>
      {total > 0 && (
        <ul className="mt-5 space-y-2.5">
          {sorted.slice(0, 5).map((o) => {
            const n = counts[o.slug] ?? 0;
            return (
              <li key={o.slug} className="flex items-center gap-3 text-xs">
                <span className="w-24 shrink-0 truncate text-ivory/90">{o.name}</span>
                <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(n / max) * 100}%`, background: o.color }} />
                </span>
                <span className="w-8 text-right text-mist">{n}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
