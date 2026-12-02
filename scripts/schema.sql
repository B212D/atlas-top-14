-- Schéma PostgreSQL des fonctions communautaires (votes, contact, popularité).
-- À exécuter une fois sur la base de production (Neon, Supabase, Hyperdrive…) :
--   psql "$DATABASE_URL" -f scripts/schema.sql
CREATE TABLE IF NOT EXISTS fan_votes (
  id serial PRIMARY KEY,
  club_slug text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS contact_messages (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS page_views (
  id serial PRIMARY KEY,
  kind text NOT NULL,
  slug text NOT NULL,
  views integer NOT NULL DEFAULT 0
);
