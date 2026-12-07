import type { Booking } from './find-conflict.ts'

export type BookingResult =
  | { ok: true; bookings: readonly Booking[] }
  | { ok: false; conflict: Booking }

export function requestBooking(
  requested: Booking,
  bookings: readonly Booking[],
): BookingResult {
  // TODO: implemente a regra de aceitação da reserva.
  void requested
  void bookings
  throw new Error('Implemente requestBooking')
}
