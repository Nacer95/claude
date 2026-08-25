import { listRooms, listReservations } from "@/lib/hotel/store";

const STATUS_LABEL = { libre: "Libre", occupee: "Occupée", maintenance: "Maintenance" } as const;
const STATUS_DOT = {
  libre: "bg-emerald-500",
  occupee: "bg-[var(--color-accent)]",
  maintenance: "bg-amber-500",
} as const;

export default async function HotelDashboard() {
  const [rooms, reservations] = await Promise.all([listRooms(), listReservations()]);

  const free = rooms.filter((r) => r.status === "libre").length;
  const occupied = rooms.filter((r) => r.status === "occupee").length;
  const upcoming = reservations
    .filter((r) => r.status === "confirmee")
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-3xl">Tableau de bord</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Données stockées comme fichiers versionnés dans ce dépôt Git.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <p className="text-sm text-[var(--color-muted)]">Chambres</p>
          <p className="mt-1 text-3xl font-display">{rooms.length}</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <p className="text-sm text-[var(--color-muted)]">Libres</p>
          <p className="mt-1 text-3xl font-display">{free}</p>
        </div>
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
          <p className="text-sm text-[var(--color-muted)]">Occupées</p>
          <p className="mt-1 text-3xl font-display">{occupied}</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl">Prochaines réservations</h2>
        {upcoming.length === 0 ? (
          <p className="mt-3 text-[var(--color-muted)]">Aucune réservation à venir.</p>
        ) : (
          <ul className="mt-4 divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
            {upcoming.map((r) => {
              const room = rooms.find((room) => room.id === r.roomId);
              return (
                <li key={r.id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="font-medium">{r.guestName}</p>
                    <p className="text-sm text-[var(--color-muted)]">
                      Chambre {room?.number ?? "?"} · {r.checkIn} → {r.checkOut}
                    </p>
                  </div>
                  <span className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
                    <span className={`h-2 w-2 rounded-full ${STATUS_DOT[room?.status ?? "libre"]}`} />
                    {STATUS_LABEL[room?.status ?? "libre"]}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
