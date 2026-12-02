import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { name?: string; email?: string; message?: string };
    const name = (body.name ?? "").trim().slice(0, 120);
    const email = (body.email ?? "").trim().slice(0, 200);
    const message = (body.message ?? "").trim().slice(0, 4000);
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      return Response.json({ error: "Veuillez renseigner un nom, un email valide et un message (10 caractères min.)." }, { status: 400 });
    }
    await db.insert(contactMessages).values({ name, email, message });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Service momentanément indisponible. Écrivez directement à bruno312design@gmail.com." }, { status: 503 });
  }
}
