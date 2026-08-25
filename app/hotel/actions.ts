"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createRoom as createRoomInStore,
  deleteRoom as deleteRoomInStore,
  updateRoomStatus as updateRoomStatusInStore,
  createReservation as createReservationInStore,
  cancelReservation as cancelReservationInStore,
} from "@/lib/hotel/store";
import type { RoomStatus, RoomType } from "@/lib/hotel/types";

const ROOM_TYPES: RoomType[] = ["simple", "double", "suite"];
const ROOM_STATUSES: RoomStatus[] = ["libre", "occupee", "maintenance"];

export async function createRoomAction(formData: FormData) {
  const number = String(formData.get("number") ?? "").trim();
  const type = String(formData.get("type") ?? "");
  const price = Number(formData.get("price"));

  if (!number || !ROOM_TYPES.includes(type as RoomType) || !Number.isFinite(price) || price <= 0) {
    redirect("/hotel/rooms?error=" + encodeURIComponent("Formulaire invalide"));
  }

  try {
    await createRoomInStore({ number, type: type as RoomType, price, status: "libre" });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    redirect("/hotel/rooms?error=" + encodeURIComponent(message));
  }

  revalidatePath("/hotel/rooms");
  revalidatePath("/hotel");
  redirect("/hotel/rooms");
}

export async function deleteRoomAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (id) {
    await deleteRoomInStore(id);
    revalidatePath("/hotel/rooms");
    revalidatePath("/hotel");
  }
  redirect("/hotel/rooms");
}

export async function updateRoomStatusAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (id && ROOM_STATUSES.includes(status as RoomStatus)) {
    await updateRoomStatusInStore(id, status as RoomStatus);
    revalidatePath("/hotel/rooms");
    revalidatePath("/hotel");
  }
  redirect("/hotel/rooms");
}

export async function createReservationAction(formData: FormData) {
  const roomId = String(formData.get("roomId") ?? "");
  const guestName = String(formData.get("guestName") ?? "").trim();
  const guestEmail = String(formData.get("guestEmail") ?? "").trim();
  const checkIn = String(formData.get("checkIn") ?? "");
  const checkOut = String(formData.get("checkOut") ?? "");

  if (!roomId || !guestName || !guestEmail || !checkIn || !checkOut) {
    redirect("/hotel/reservations?error=" + encodeURIComponent("Formulaire invalide"));
  }

  try {
    await createReservationInStore({ roomId, guestName, guestEmail, checkIn, checkOut });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur inconnue";
    redirect("/hotel/reservations?error=" + encodeURIComponent(message));
  }

  revalidatePath("/hotel/reservations");
  revalidatePath("/hotel");
  redirect("/hotel/reservations");
}

export async function cancelReservationAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (id) {
    await cancelReservationInStore(id);
    revalidatePath("/hotel/reservations");
    revalidatePath("/hotel");
  }
  redirect("/hotel/reservations");
}
