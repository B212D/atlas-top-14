import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// Votes des supporters : "Quel est votre club de cœur ?"
export const fanVotes = pgTable("fan_votes", {
  id: serial("id").primaryKey(),
  clubSlug: text("club_slug").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Messages envoyés depuis le formulaire de contact
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Compteur de consultations des fiches joueurs / clubs (popularité)
export const pageViews = pgTable("page_views", {
  id: serial("id").primaryKey(),
  kind: text("kind").notNull(),
  slug: text("slug").notNull(),
  views: integer("views").notNull().default(0),
});
