import Link from "next/link";

export default function HotelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/hotel" className="font-display text-lg font-semibold">
            Hôtel — Gestion
          </Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/hotel" className="hover:text-[var(--color-accent)]">
              Tableau de bord
            </Link>
            <Link href="/hotel/rooms" className="hover:text-[var(--color-accent)]">
              Chambres
            </Link>
            <Link href="/hotel/reservations" className="hover:text-[var(--color-accent)]">
              Réservations
            </Link>
            <Link href="/" className="text-[var(--color-muted)] hover:text-[var(--color-accent)]">
              ← Site
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
