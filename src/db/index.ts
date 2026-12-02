import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// La base de données n'est utilisée que pour les fonctions "communautaires"
// (votes, contact). Toutes les données rugby sont embarquées dans le code :
// le site se construit et se déploie donc même sans DATABASE_URL.
// La connexion est créée paresseusement à la première requête.

const globalForDb = globalThis as typeof globalThis & {
  __top14Pool?: Pool;
  __top14Db?: NodePgDatabase;
};

function init(): NodePgDatabase {
  if (globalForDb.__top14Db) return globalForDb.__top14Db;
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  const pool = globalForDb.__top14Pool ?? new Pool({ connectionString: databaseUrl });
  globalForDb.__top14Pool = pool;
  const instance = drizzle(pool);
  globalForDb.__top14Db = instance;
  return instance;
}

export const db = new Proxy({} as NodePgDatabase, {
  get(_target, prop) {
    const real = init();
    const value = Reflect.get(real, prop);
    return typeof value === "function" ? value.bind(real) : value;
  },
});
