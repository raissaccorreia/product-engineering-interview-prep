import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import type { Booking } from '../../attempt.ts'
import { BookingList } from './BookingList.tsx'
import { BookingRequestDemo } from './BookingRequestDemo.tsx'
import './styles.css'

const sampleBookings: readonly Booking[] = [
  { id: 1, slot: { start: 840, end: 900 } },
  { id: 2, slot: { start: 540, end: 600 } },
  { id: 3, slot: { start: 660, end: 720 } },
]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main>
      <h1>Room schedule</h1>
      <section aria-labelledby="scheduled-title">
        <h2 id="scheduled-title">Available request</h2>
        <BookingRequestDemo
          initialBookings={sampleBookings}
          requested={{ id: 4, slot: { start: 600, end: 660 } }}
        />
      </section>
      <section aria-labelledby="conflict-title">
        <h2 id="conflict-title">Conflicting request</h2>
        <BookingRequestDemo
          initialBookings={sampleBookings}
          requested={{ id: 5, slot: { start: 570, end: 630 } }}
        />
      </section>
      <section aria-labelledby="empty-title">
        <h2 id="empty-title">Empty schedule preview</h2>
        <BookingList bookings={[]} />
      </section>
    </main>
  </StrictMode>,
)
