import { overlaps, type TimeSlot } from './solution.ts'

export type Booking = {
  id: string
  slot: TimeSlot
}

export function findConflict(
  requested: TimeSlot,
  bookings: readonly Booking[],
): Booking | undefined {
  return bookings.find(b => overlaps(requested, b.slot))
}
