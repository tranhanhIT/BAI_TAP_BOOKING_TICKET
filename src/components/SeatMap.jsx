import React from 'react';
import SeatRow from './SeatRow.jsx';

export default function SeatMap({ rows, selectedSeats, onToggle, isSelecting }) {
  return (
    <section className="min-w-0 p-3 sm:p-4 pb-0">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h2 className="sr-only">Seat Map</h2>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-200">
          <span className="flex items-center gap-2"><i className="h-4 w-5 rounded border-2 border-amber-400 bg-stone-200"/>Empty Seat</span>
          <span className="flex items-center gap-2"><i className="h-4 w-5 rounded bg-green-300"/>Selected Seat</span>
          <span className="flex items-center gap-2"><i className="h-4 w-5 rounded bg-red-600"/>Reserved Seat</span>
        </div>
        <span className="text-sm text-slate-300">{rows.flatMap(row => row.danhSachGhe).filter(seat => !seat.daDat).length} seats available</span>
      </div>
      <div className="overflow-x-auto pb-1">
        <div className="mx-auto min-w-[475px] max-w-[645px]">
          <div className="seat-grid mb-2 text-center text-xs text-slate-300">
            <span />
            {Array.from({ length: 12 }, (_, i) => <React.Fragment key={i}>{i === 5 && <span /> }<span>{i + 1}</span></React.Fragment>)}
          </div>
          <div className="space-y-1">
            {rows.map(row => <SeatRow key={row.hang} row={row} selectedSeats={selectedSeats} onToggle={onToggle} isSelecting={isSelecting}/>)}
          </div>
          <div className="mt-2 text-center">
            <div className="screen mx-auto w-[86%]"/>
            <p className="mt-1 text-xs font-bold uppercase tracking-[.25em] text-amber-200">Screen this way</p>
          </div>
        </div>
      </div>
    </section>
  );
}
