"use client";

import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const j = (await r.json()) as { error?: string };
      if (!r.ok) throw new Error(j.error ?? "Erreur");
      setState("ok");
      form.reset();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Erreur");
      setState("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-sport mb-1.5 block text-[0.68rem] text-gold-400">Nom</span>
          <input name="name" required minLength={2} className="input-lux" placeholder="Votre nom" />
        </label>
        <label className="block">
          <span className="font-sport mb-1.5 block text-[0.68rem] text-gold-400">Email</span>
          <input name="email" type="email" required className="input-lux" placeholder="vous@exemple.fr" />
        </label>
      </div>
      <label className="block">
        <span className="font-sport mb-1.5 block text-[0.68rem] text-gold-400">Message</span>
        <textarea name="message" required minLength={10} rows={5} className="input-lux resize-y" placeholder="Une correction, une idée, une demande de partenariat…" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn-gold disabled:opacity-60">
          {state === "sending" ? "Envoi…" : "Envoyer le message"}
        </button>
        {state === "ok" && <p className="text-sm text-emerald-300">Message envoyé, merci !</p>}
        {state === "error" && <p className="text-sm text-rose-300">{msg}</p>}
      </div>
    </form>
  );
}
