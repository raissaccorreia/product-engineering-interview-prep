import type { Booking, TimeSlot } from './attempt.ts'

export type RescheduleResult =
  | { status: 'rescheduled'; bookings: readonly Booking[] }
  | { status: 'not-found' }
  | { status: 'conflict'; conflict: Booking }

export function rescheduleBooking(
  id: Booking['id'],
  requestedSlot: TimeSlot,
  bookings: readonly Booking[],
): RescheduleResult {
  // TODO: implemente o reagendamento.
  void id
  void requestedSlot
  void bookings
  throw new Error('Implemente rescheduleBooking')
}
