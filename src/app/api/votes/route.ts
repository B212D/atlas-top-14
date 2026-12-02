import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { fanVotes } from "@/db/schema";
import { clubs } from "@/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db
      .select({ club: fanVotes.clubSlug, n: sql<number>`count(*)::int` })
      .from(fanVotes)
      .groupBy(fanVotes.clubSlug)
      .orderBy(desc(sql`count(*)`));
    const counts: Record<string, number> = {};
    for (const r of rows) counts[r.club] = r.n;
    return Response.json({ counts });
  } catch {
    return Response.json({ counts: {}, error: "db" }, { status: 503 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { club?: string };
    const slug = body.club ?? "";
    if (!clubs.some((c) => c.slug === slug)) {
      return Response.json({ error: "club inconnu" }, { status: 400 });
    }
    await db.insert(fanVotes).values({ clubSlug: slug });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "db" }, { status: 503 });
  }
}
