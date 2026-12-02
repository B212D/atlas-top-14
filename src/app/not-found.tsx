import Link from "next/link";
import { RugbyBall } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center">
      <RugbyBall className="h-20 w-20 text-gold-500" />
      <h1 className="font-display mt-6 text-5xl font-semibold">En-avant !</h1>
      <p className="mt-4 text-mist">Cette page n&apos;existe pas ou a été déplacée. Retour au centre du terrain.</p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="btn-gold">Accueil</Link>
        <Link href="/clubs" className="btn-ghost">Les clubs</Link>
      </div>
    </div>
  );
}
