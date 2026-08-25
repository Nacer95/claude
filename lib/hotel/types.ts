export type RoomType = "simple" | "double" | "suite";
export type RoomStatus = "libre" | "occupee" | "maintenance";

export interface Room {
  id: string;
  number: string;
  type: RoomType;
  price: number;
  status: RoomStatus;
}

export type ReservationStatus = "confirmee" | "annulee";

export interface Reservation {
  id: string;
  roomId: string;
  guestName: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  status: ReservationStatus;
  createdAt: string;
}
