import React from 'react';

// Props truyền từ SeatMap xuống: từng hàng, ghế đang chọn và callback.
export default function SeatRow({ row, selectedSeats, onToggle, isSelecting }) {
  return (
    <div className={'seat-grid ' + (row.hang === 'F' ? 'mt-2' : '')}>
      <span className="text-center text-xs font-bold text-amber-300">{row.hang}</span>
      {row.danhSachGhe.map((seat, index) => {
        const selected = selectedSeats.some(item => item.soGhe === seat.soGhe);
        const style = seat.daDat ? 'gheDuocChon' : selected ? 'gheDangChon' : 'ghe';
        return (
          <React.Fragment key={seat.soGhe}>
            {index === 5 && <span aria-hidden="true" />}
            <button type="button" className={style}
              disabled={seat.daDat || !isSelecting}
              aria-pressed={selected}
              aria-label={seat.soGhe + (seat.daDat ? ' — reserved' : selected ? ' — selected' : ' — available')}
              onClick={() => onToggle(seat.soGhe)}/>
          </React.Fragment>
        );
      })}
    </div>
  );
}
