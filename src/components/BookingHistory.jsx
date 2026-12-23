import React from 'react';

export default function BookingHistory({ bookings }) {
  return (
    <section className="p-3 sm:p-4">
      <h2 className="sr-only">Booking Results</h2>
      <div className="overflow-x-auto rounded-md border border-slate-300 bg-white">
        <table className="booking-results w-full table-fixed text-left text-sm text-slate-900">
          <thead className="bg-white font-semibold">
            <tr>
              <th>Name</th>
              <th className="text-center">Number of Seats</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {!bookings.length && <tr aria-hidden="true"><td className="h-10"></td><td></td><td></td></tr>}
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td className="break-words">{booking.name}</td>
                <td className="text-center">{booking.seats.length}</td>
                <td className="break-words font-semibold">{booking.seats.join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
