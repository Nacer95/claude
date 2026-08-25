import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { commitToGit } from "./git";
import type { Room, Reservation } from "./types";

const DATA_DIR = path.join(process.cwd(), "data", "hotel");
const ROOMS_DIR = path.join(DATA_DIR, "rooms");
const RESERVATIONS_DIR = path.join(DATA_DIR, "reservations");

async function ensureDirs() {
  await fs.mkdir(ROOMS_DIR, { recursive: true });
  await fs.mkdir(RESERVATIONS_DIR, { recursive: true });
}

async function readAll<T>(dir: string): Promise<T[]> {
  await ensureDirs();
  const files = await fs.readdir(dir);
  return Promise.all(
    files
      .filter((f) => f.endsWith(".json"))
      .map(async (f) => JSON.parse(await fs.readFile(path.join(dir, f), "utf-8")) as T)
  );
}

async function writeEntity(filePath: string, data: unknown) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2) + "\n", "utf-8");
}

// --- Rooms ---

export async function listRooms(): Promise<Room[]> {
  const rooms = await readAll<Room>(ROOMS_DIR);
  return rooms.sort((a, b) => a.number.localeCompare(b.number));
}

export async function getRoom(id: string): Promise<Room | null> {
  try {
    const raw = await fs.readFile(path.join(ROOMS_DIR, `${id}.json`), "utf-8");
    return JSON.parse(raw) as Room;
  } catch {
    return null;
  }
}

export async function createRoom(input: Omit<Room, "id">): Promise<Room> {
  await ensureDirs();
  const existing = await listRooms();
  if (existing.some((r) => r.number === input.number)) {
    throw new Error(`La chambre ${input.number} existe déjà`);
  }

  const room: Room = { id: randomUUID(), ...input };
  const filePath = path.join(ROOMS_DIR, `${room.id}.json`);
  await writeEntity(filePath, room);
  await commitToGit(`hotel: ajoute la chambre ${room.number}`, [filePath]);
  return room;
}

export async function deleteRoom(id: string): Promise<void> {
  const room = await getRoom(id);
  const filePath = path.join(ROOMS_DIR, `${id}.json`);
  await fs.rm(filePath, { force: true });
  await commitToGit(`hotel: supprime la chambre ${room?.number ?? id}`, [filePath]);
}

export async function updateRoomStatus(id: string, status: Room["status"]): Promise<void> {
  const room = await getRoom(id);
  if (!room) throw new Error("Chambre introuvable");
  room.status = status;
  const filePath = path.join(ROOMS_DIR, `${id}.json`);
  await writeEntity(filePath, room);
  await commitToGit(`hotel: statut de la chambre ${room.number} -> ${status}`, [filePath]);
}

// --- Reservations ---

export async function listReservations(): Promise<Reservation[]> {
  const reservations = await readAll<Reservation>(RESERVATIONS_DIR);
  return reservations.sort((a, b) => a.checkIn.localeCompare(b.checkIn));
}

function datesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  return aStart < bEnd && bStart < aEnd;
}

export async function createReservation(input: {
  roomId: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
}): Promise<Reservation> {
  await ensureDirs();

  const room = await getRoom(input.roomId);
  if (!room) throw new Error("Chambre introuvable");

  if (input.checkOut <= input.checkIn) {
    throw new Error("La date de départ doit être après la date d'arrivée");
  }

  const existing = await listReservations();
  const conflict = existing.some(
    (r) =>
      r.roomId === input.roomId &&
      r.status === "confirmee" &&
      datesOverlap(input.checkIn, input.checkOut, r.checkIn, r.checkOut)
  );
  if (conflict) {
    throw new Error(`La chambre ${room.number} est déjà réservée sur cette période`);
  }

  const reservation: Reservation = {
    id: randomUUID(),
    ...input,
    status: "confirmee",
    createdAt: new Date().toISOString(),
  };
  const filePath = path.join(RESERVATIONS_DIR, `${reservation.id}.json`);
  await writeEntity(filePath, reservation);
  await commitToGit(`hotel: réservation chambre ${room.number} pour ${input.guestName}`, [
    filePath,
  ]);
  return reservation;
}

export async function cancelReservation(id: string): Promise<void> {
  const filePath = path.join(RESERVATIONS_DIR, `${id}.json`);
  const raw = await fs.readFile(filePath, "utf-8");
  const reservation = JSON.parse(raw) as Reservation;
  reservation.status = "annulee";
  await writeEntity(filePath, reservation);
  await commitToGit(`hotel: annule la réservation ${id}`, [filePath]);
}
