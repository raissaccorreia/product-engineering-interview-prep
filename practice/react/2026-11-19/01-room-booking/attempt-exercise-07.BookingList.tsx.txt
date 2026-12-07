import * as React from 'react'
import type { Booking } from '../../attempt.ts'
import { getBookingsForDisplay } from '../../attempt.ts'
import { requestBooking } from '../../attempt.ts'

type BookingListProps = {
  bookings: readonly Booking[]
}

export function BookingList({ bookings }: BookingListProps) {
 const [startTime, setStart] = React.useState(0);
 const [endTime, setEnd] = React.useState(0);
 const [schedule, setSchedule] = React.useState(bookings)
 const [requestApproved, setRequestApproved] = React.useState(false);
 const [conflict, setConflict] = React.useState(null);
 
 function handleRequestSchedule() {
    const requested = {id: null, slot: {start: startTime, end: endTime}}
    const response = requestBooking(requested, bookings)
    
    if (response.ok) {
      setRequestApproved(response.ok)
      setSchedule(response.bookings)
    } else {
       setRequestApproved(response.ok)
       setConflict(response.conflict)
    }
 }
 
  if (schedule.length <= 0) {
     return <p>No bookings yet.</p>
  }
   return (
   <>
      <ul>
         {getBookingsForDisplay(schedule).map((b: Booking) => {
            return (
               <li key={b.id}>
                  {`${b.id}: ${b.slot.start} - ${b.slot.end}`}
               </li>
             )
         })}
       </ul>
       <form onSubmit={event => {
          event.preventDefault()
          handleRequestSchedule()
        }}>
       <input 
          id="start"
          type="number"
          value={startTime}
          onChange={e => setStart(e.currentTarget.value)}
        />
       <input 
          id="end"
          type="number"
          value={endTime}
          onChange={e => setEnd(e.currentTarget.value)}
        />
        <button type="submit">Request Booking</button>
       </form>
       {conflict && (
          <p>Conflict starts at {conflict.slot.start} and ends at {conflict.slot.end}</p>
       )}
     </>
   )
}
