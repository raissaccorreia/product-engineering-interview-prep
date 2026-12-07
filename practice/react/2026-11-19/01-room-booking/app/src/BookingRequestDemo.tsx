import type { Booking } from '../../attempt.ts'
import { BookingList } from './BookingList.tsx'

type BookingRequestDemoProps = {
  initialBookings: readonly Booking[]
  requested: Booking
}

export function BookingRequestDemo({ initialBookings, requested }: BookingRequestDemoProps) {
  return (
    <>
      <BookingList bookings={initialBookings} />
      <p>
        Request #{requested.id}: {requested.slot.start}–{requested.slot.end}
      </p>
      {/* TODO: conecte o pedido ao botão e mostre o resultado. */}
      <button type="button">Request booking</button>
    </>
  )
}
