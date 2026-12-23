import React from 'react';

// Only the selection count is shown before confirmation.
export default function BookingSummary({ state, onConfirm }) {
  const count = state.selectedSeats.length;
  const target = Number(state.seatCount);
  const canConfirm = state.isSelecting && count > 0 && count === target;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 px-3 pb-3">
      {state.isSelecting && (
        <p className="text-sm text-slate-200" aria-live="polite">
          Selected: <strong className="text-amber-300">{count}/{target}</strong>
        </p>
      )}
      <button type="button" onClick={onConfirm} disabled={!canConfirm}
        className="rounded-lg bg-amber-400 px-5 py-2 font-bold text-slate-950 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-40">
        Confirm Selection
      </button>
    </div>
  );
}
