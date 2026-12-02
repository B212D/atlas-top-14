import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SectionTitle, Shield } from "@/components/ui";

export const metadata: Metadata = {
  title: "À propos, sources et contact",
  description: "Qui a créé l'Atlas du TOP 14, d'où viennent les données et comment contacter 14SD006 Bruno.",
};

const sources = [
  ["Composition du TOP 14 2026-2027, budgets, stades, entraîneurs", "Wikipédia FR « Championnat de France de rugby à XV 2026-2027 » et L'Équipe (classement des budgets 2026-2027)"],
  ["Capacités des stades", "LNR (homologation) via Wikipédia"],
  ["Effectifs 2026-2027", "Pages Wikipédia des clubs, sections « Effectif 2026-2027 » (consultation décembre 2026)"],
  ["Fiches joueurs, palmarès, parcours, légendes", "Pages Wikipédia FR des joueurs (infobox + section Palmarès)"],
  ["Palmarès des clubs", "Pages Wikipédia FR des clubs"],
  ["Équipementiers 2026-2027", "Sites officiels des clubs, presse régionale et boutiques officielles"],
  ["Photos & logos", "Wikimedia Commons / Wikipédia — logos : propriété exclusive des clubs"],
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
      <div className="flex items-center gap-4">
        <Shield className="h-14 w-14" />
        <SectionTitle kicker="À propos" title={<>Atlas du <span className="gold-text italic">TOP 14</span></>} />
      </div>

      <div className="card-lux card-static mt-10 p-8">
        <p className="font-sport text-xs text-gold-400">Créateur</p>
        <p className="font-display mt-2 text-3xl font-semibold">14SD006 Bruno</p>
        <p className="mt-3 text-ivory/85">
          Conception, design et développement : une encyclopédie de luxe pour les passionnés de rugby, pensée pour être déployée en quelques minutes.
        </p>
        <a href="mailto:bruno312design@gmail.com" className="btn-gold mt-6">bruno312design@gmail.com</a>
      </div>

      <section className="mt-14">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Sources & méthode de vérification</h3>
        <div className="card-lux card-static divide-y divide-white/5 p-2">
          {sources.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-4 py-3.5 text-sm sm:grid-cols-[1fr_1.4fr] sm:gap-6">
              <p className="font-semibold text-ivory">{k}</p>
              <p className="text-mist">{v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-mist">
          Les informations de la saison 2026-2027 ont été recoupées en décembre 2026 : liste des 14 clubs (promotion de Vannes, relégation de Montauban,
          maintien de Perpignan via le match d&apos;accession), tenant du titre (Stade Toulousain, champion 2026), budgets, entraîneurs et capitaines. Les
          statistiques de joueurs proviennent des sources publiques citées ; elles peuvent évoluer au fil de la saison. Ce site est indépendant et non
          officiel : les logos, noms et marques appartiennent à leurs propriétaires respectifs et sont utilisés à titre informatif.
        </p>
      </section>

      <section className="mt-14">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Déploiement</h3>
        <div className="card-lux card-static grid gap-6 p-8 md:grid-cols-3">
          {[
            ["Vercel", "Importez le dépôt, aucune variable n'est obligatoire. Ajoutez DATABASE_URL (Neon, Supabase…) pour activer votes et messages."],
            ["Cloudflare", "Déploiement via OpenNext (@opennextjs/cloudflare). Les pages sont statiques ; une base accessible par Hyperdrive active les fonctions communautaires."],
            ["Arena", "Build et démarrage automatiques : la base PostgreSQL fournie est utilisée directement."],
          ].map(([t, d]) => (
            <div key={t}>
              <p className="font-display text-2xl text-gold-300">{t}</p>
              <p className="mt-2 text-sm text-mist">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" id="contact">
        <h3 className="font-sport mb-5 text-sm text-gold-400">Contact</h3>
        <div className="card-lux card-static p-8">
          <p className="mb-6 text-sm text-mist">Une erreur, une mise à jour, une idée ? Écrivez-nous.</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
