import { listRooms } from "@/lib/hotel/store";
import { createRoomAction, deleteRoomAction, updateRoomStatusAction } from "@/app/hotel/actions";
import type { RoomStatus, RoomType } from "@/lib/hotel/types";

const TYPE_LABEL: Record<RoomType, string> = {
  simple: "Simple",
  double: "Double",
  suite: "Suite",
};

const STATUS_LABEL: Record<RoomStatus, string> = {
  libre: "Libre",
  occupee: "Occupée",
  maintenance: "Maintenance",
};

export default async function RoomsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const rooms = await listRooms();

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="text-3xl">Chambres</h1>
        <p className="mt-2 text-[var(--color-muted)]">
          Chaque création, modification ou suppression est un commit Git.
        </p>
      </div>

      {error && (
        <p className="rounded-[var(--radius-md)] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <form
        action={createRoomAction}
        className="flex flex-wrap items-end gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
      >
        <label className="flex flex-col gap-1 text-sm">
          Numéro
          <input
            name="number"
            required
            placeholder="101"
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Type
          <select
            name="type"
            defaultValue="simple"
            className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          >
            <option value="simple">Simple</option>
            <option value="double">Double</option>
            <option value="suite">Suite</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Prix / nuit (€)
          <input
            name="price"
            type="number"
            min="1"
            step="1"
            required
            placeholder="89"
            className="w-28 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-3 py-2"
          />
        </label>
        <button
          type="submit"
          className="rounded-[var(--radius-md)] bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2e2c7a]"
        >
          Ajouter la chambre
        </button>
      </form>

      <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)]">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-[var(--color-surface)] text-[var(--color-muted)]">
            <tr>
              <th className="px-5 py-3">Numéro</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Prix</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {rooms.map((room) => (
              <tr key={room.id}>
                <td className="px-5 py-3 font-medium">{room.number}</td>
                <td className="px-5 py-3">{TYPE_LABEL[room.type]}</td>
                <td className="px-5 py-3">{room.price} €</td>
                <td className="px-5 py-3">
                  <form action={updateRoomStatusAction} className="inline-flex items-center gap-2">
                    <input type="hidden" name="id" value={room.id} />
                    <select
                      name="status"
                      defaultValue={room.status}
                      className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-white)] px-2 py-1 text-sm"
                    >
                      <option value="libre">{STATUS_LABEL.libre}</option>
                      <option value="occupee">{STATUS_LABEL.occupee}</option>
                      <option value="maintenance">{STATUS_LABEL.maintenance}</option>
                    </select>
                    <button type="submit" className="text-sm text-[var(--color-accent)] hover:underline">
                      Mettre à jour
                    </button>
                  </form>
                </td>
                <td className="px-5 py-3 text-right">
                  <form action={deleteRoomAction}>
                    <input type="hidden" name="id" value={room.id} />
                    <button type="submit" className="text-sm text-red-600 hover:underline">
                      Supprimer
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {rooms.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-[var(--color-muted)]">
                  Aucune chambre pour le moment.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
