import React from 'react';

export default function BookingForm({ state, onChange, onStart, onCancel }) {
  const availableSeats = state.rows.flatMap(row => row.danhSachGhe).filter(seat => !seat.daDat).length;

  return (
    <form className="p-3 sm:p-4"
      onSubmit={event => { event.preventDefault(); onStart(); }}>
      <h2 className="sr-only">Enter your details to select seats</h2>

      <div className="grid items-end gap-3 sm:grid-cols-[3fr_2fr_auto]">
        <div>
          <label htmlFor="customerName" className="mb-1 block text-sm font-semibold">
            Name <span className="text-red-400">*</span>
          </label>
          <input id="customerName" type="text" required autoComplete="name"
            value={state.customerName} disabled={state.isSelecting}
            onChange={event => onChange('customerName', event.target.value)}
            placeholder="Enter your full name"
            className="h-10 w-full rounded-md border border-white/40 bg-black/35 px-4 text-white placeholder:text-stone-400 disabled:opacity-70"/>
        </div>

        <div>
          <label htmlFor="seatCount" className="mb-1 block text-sm font-semibold">
            Number of Seats <span className="text-red-400">*</span>
          </label>
          <input id="seatCount" type="number" min="1" max={Math.max(1, availableSeats)}
            placeholder="Enter seat count" step="1" required value={state.seatCount} disabled={state.isSelecting}
            onChange={event => onChange('seatCount', event.target.value)}
            className="h-10 w-full rounded-md border border-white/40 bg-black/35 px-4 text-white disabled:opacity-70"/>
        </div>
        <div className="sm:pb-0">
        {state.isSelecting ?
          <button type="button" onClick={onCancel} className="rounded-lg border border-white/40 px-4 py-2.5 font-semibold hover:bg-white/10">
            Edit Details
          </button> :
          <button type="submit" className="rounded-lg bg-amber-400 px-4 py-2.5 font-bold text-stone-950 hover:bg-amber-300">
            Start Selecting
          </button>}
        </div>
      </div>
    </form>
  );
}
