import { listReservations, listRooms } from "@/lib/hotel/store";
import { createReservationAction, cancelReservationAction } from "@/app/hotel/actions";

export default async function ReservationsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const [reservations, rooms] = await Promise.all([listReservations(), listRooms()]);
  const roomsById = new Map(rooms.map((r) => [r.id, r]));

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-3xl">Réservations</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Chaque réservation est un fichier committé dans le dépôt Git.
        </p>
      </div>

      {error && (
        <p className="rounded-[var(--radius-md)] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <form
        action={createReservationAction}
        className="flex flex-wrap items-end gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
      >
        <label className="flex flex-col gap-1 text-sm">
          Chambre
          <select
            name="roomId"
            required
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          >
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.number} · {room.price} €/nuit
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Client
          <input
            name="guestName"
            required
            placeholder="Nom complet"
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Email
          <input
            name="guestEmail"
            type="email"
            required
            placeholder="client@example.com"
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Arrivée
          <input
            name="checkIn"
            type="date"
            required
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Départ
          <input
            name="checkOut"
            type="date"
            required
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <button
          type="submit"
          className="rounded-[var(--radius-md)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2e2c7a]"
        >
          Réserver
        </button>
      </form>

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-[var(--color-surface)] text-[var(--color-muted)]">
            <tr>
              <th className="px-5 py-3">Client</th>
              <th className="px-5 py-3">Chambre</th>
              <th className="px-5 py-3">Séjour</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {reservations.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3">
                  <p className="font-medium">{r.guestName}</p>
                  <p className="text-[var(--color-muted)]">{r.guestEmail}</p>
                </td>
                <td className="px-5 py-3">{roomsById.get(r.roomId)?.number ?? "—"}</td>
                <td className="px-5 py-3">
                  {r.checkIn} → {r.checkOut}
                </td>
                <td className="px-5 py-3">
                  {r.status === "confirmee" ? (
                    <span className="text-emerald-600">Confirmée</span>
                  ) : (
                    <span className="text-[var(--color-muted)]">Annulée</span>
                  )}
                </td>
                <td className="px-5 py-3 text-right">
                  {r.status === "confirmee" && (
                    <form action={cancelReservationAction}>
                      <input type="hidden" name="id" value={r.id} />
                      <button type="submit" className="text-sm text-red-600 hover:underline">
                        Annuler
                      </button>
                    </form>
                  )}
                </td>
              </tr>
            ))}
            {reservations.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-[var(--color-muted)]">
                  Aucune réservation pour le moment.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
