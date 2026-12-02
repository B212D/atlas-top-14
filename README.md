# Atlas du TOP 14 — saison 2026-2027

Encyclopédie de luxe des 14 clubs du TOP 14 : effectifs 2026-2027, anciens joueurs (Hall of Fame), statistiques et
fiches individuelles avec palmarès, logos officiels, budgets, sponsors / équipementiers, histoire de chaque club,
classement et dates clés de la saison.

**Créé par 14SD006 Bruno — bruno312design@gmail.com**

## Pile technique

- Next.js 16 (App Router, pages statiques SSG + ISR 24 h), React 19, Tailwind CSS 4
- Données rugby embarquées dans le code (`src/data`) → le site se construit **sans base de données**
- PostgreSQL + Drizzle ORM uniquement pour les fonctions communautaires : votes « club de cœur » et formulaire de contact
  (`src/db/schema.ts`). Sans `DATABASE_URL`, ces deux fonctions se désactivent proprement, tout le reste fonctionne.

## Lancer en local

```bash
npm install
cp .env.example .env        # optionnel : DATABASE_URL pour les votes / messages
npx drizzle-kit push        # optionnel : crée les tables (ou : psql "$DATABASE_URL" -f scripts/schema.sql)
npm run dev
```

## Déployer

### Vercel
1. Importer le dépôt (framework détecté automatiquement).
2. Variables (facultatives) : `DATABASE_URL` (Neon, Supabase, Vercel Postgres…) et `NEXT_PUBLIC_SITE_URL`.
3. Pour activer les votes : exécuter une fois `psql "$DATABASE_URL" -f scripts/schema.sql` sur la base de production.

### Cloudflare (Workers / Pages via OpenNext)
1. `npm i @opennextjs/cloudflare wrangler`
2. Ajouter un `wrangler.jsonc` (compatibility_flags : `nodejs_compat`) puis `npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy`.
3. Les pages sont statiques ; pour les votes, lier une base PostgreSQL via **Hyperdrive** et fournir `DATABASE_URL`.

### Arena
Build et démarrage automatiques (`npm run build` / `npm run start`), la base PostgreSQL de la plateforme est utilisée telle quelle.
Healthcheck : `/api/health`.

## Données & vérification

- Les 14 clubs 2026-2027 : Toulouse (tenant du titre), Montpellier, Stade Français, Pau, Racing 92, La Rochelle, Clermont,
  Bordeaux-Bègles, Toulon, Castres, Lyon, Bayonne, Perpignan (maintenu via le match d'accession), Vannes (promu).
- Sources : Wikipédia FR/EN (pages des clubs et du championnat), LNR (capacités), L'Équipe (budgets 2026-2027), presse et sites
  officiels (équipementiers). Dernière vérification : décembre 2026.
- `scripts/` contient la chaîne de collecte (analyse des effectifs, fiches joueurs, palmarès, photos, logos). Les JSON générés
  sont dans `src/data/players/*.json`, les photos dans `public/players`, les logos dans `public/logos`.
  Pour rafraîchir : lancer les scripts `0-` à `5-` (Node 20+, accès Internet).
- Les classements en cours (`src/data/season.ts`) sont datés (29 novembre 2026) et à mettre à jour manuellement.

## Mentions

Site indépendant, non officiel. Logos, noms et marques : propriété de leurs clubs respectifs, utilisés à titre informatif.
Photos : Wikimedia Commons / Wikipédia (licences libres, voir les pages sources).
