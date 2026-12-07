export type TimeSlot = {
  start: number
  end: number
}

export type Booking = {
   id: number
   slot: TimeSlot
}

type BookingResult =
  | { ok: true; bookings: readonly Booking[] }
  | { ok: false; conflict: Booking }
  
type RescheduleReturn =
  | { status: 'not-found' }
  | { status: 'conflict'; conflict: Booking }
  | { status: 'rescheduled'; bookings: readonly Booking[] }


export function overlaps(first: TimeSlot, second: TimeSlot): boolean {
  return first.start < second.end && second.start < first.end
}

export function findConflict(requested: TimeSlot, bookings: readonly Booking[]): Booking | undefined {
   return bookings.find(b => overlaps(requested, b.slot))
}

export function requestBooking(requested: Booking, bookings: readonly Booking[]): BookingResult {
   const conflictBooking = findConflict(requested.slot, bookings);
   
   if (conflictBooking) {
     return { ok: false, conflict: conflictBooking }
   } else {
      const bookingResult = [...bookings, requested]
      return { ok: true, bookings: bookingResult }
   }
}

export function rescheduleBooking(id: number, requestedSlot: TimeSlot, bookings: readonly Booking[]): RescheduleReturn {
   const toBeUpdatedBooking = bookings.find(b => b.id === id)
   if (!toBeUpdatedBooking) return { status: 'not-found' }
   
   const newSlotBooking = { id, slot: requestedSlot }
   const otherBookings = bookings.filter(b => b.id !== id)
   const result = requestBooking(newSlotBooking, otherBookings)
   
   if (!result.ok) {
      const { conflict } = result
      return { status: 'conflict', conflict }
    }
    const { bookings: updatedBookings } = result
    return { status: 'rescheduled', bookings: updatedBookings }
}

export function getBookingsForDisplay(bookings: readonly Booking[]) {
   return bookings.toSorted((first, second) => first.slot.start - second.slot.start)
}
