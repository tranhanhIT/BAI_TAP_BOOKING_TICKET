import * as types from './actionTypes.js';

// Tạo reducer từ dữ liệu đề bài; dòng đầu chỉ là tiêu đề cột.
export function createBookingReducer(data) {
  const initialState = {
    rows: data.filter(row => row.hang !== ''),
    customerName: '',
    seatCount: '',
    isSelecting: false,
    selectedSeats: [],
    bookings: [],
    message: '',
    isError: false,
  };

  function error(state, message) {
    return { ...state, message, isError: true };
  }

  return function bookingReducer(state = initialState, action) {
    switch (action.type) {
      case types.CHANGE_CUSTOMER: {
        const { field, value } = action.payload;
        if (state.isSelecting || !['customerName', 'seatCount'].includes(field)) return state;
        return { ...state, [field]: value, message: '', isError: false };
      }

      case types.START_SELECTING: {
        if (state.isSelecting) return state;
        const count = Number(state.seatCount);
        const available = state.rows.flatMap(row => row.danhSachGhe).filter(seat => !seat.daDat).length;
        if (!state.customerName.trim()) return error(state, 'Please enter your name.');
        if (!Number.isInteger(count) || count < 1 || count > available) {
          return error(state, 'Enter a whole number of seats between 1 and ' + available + '.');
        }
        return { ...state, customerName: state.customerName.trim(), isSelecting: true, selectedSeats: [], message: '', isError: false };
      }

      case types.TOGGLE_SEAT: {
        if (!state.isSelecting) return error(state, 'Enter your details and click Start Selecting first.');
        const seat = state.rows.flatMap(row => row.danhSachGhe).find(item => item.soGhe === action.payload);
        if (!seat || seat.daDat) return state;
        // Nếu đã chọn, click lần nữa để bỏ chọn.
        if (state.selectedSeats.some(item => item.soGhe === seat.soGhe)) {
          return { ...state, selectedSeats: state.selectedSeats.filter(item => item.soGhe !== seat.soGhe), message: '', isError: false };
        }
        if (state.selectedSeats.length >= Number(state.seatCount)) {
          return error(state, 'You have selected the requested number of seats. Remove a seat to change your selection.');
        }
        // Không thay đổi trực tiếp mảng state cũ.
        return { ...state, selectedSeats: [...state.selectedSeats, seat], message: '', isError: false };
      }

      case types.REMOVE_SEAT:
        return { ...state, selectedSeats: state.selectedSeats.filter(seat => seat.soGhe !== action.payload), message: '', isError: false };

      case types.CANCEL_SELECTION:
        return { ...state, isSelecting: false, selectedSeats: [], message: '', isError: false };

      case types.CONFIRM_BOOKING: {
        if (!state.isSelecting || state.selectedSeats.length !== Number(state.seatCount) || state.selectedSeats.length === 0) {
          return error(state, 'Select the requested number of seats before confirming.');
        }
        const ids = state.selectedSeats.map(seat => seat.soGhe);
        const booking = {
          id: state.bookings.length + 1,
          name: state.customerName,
          seats: ids,
        };
        // Chuyển ghế đang chọn thành ghế đã đặt.
        const rows = state.rows.map(row => ({
          ...row,
          danhSachGhe: row.danhSachGhe.map(seat =>
            ids.includes(seat.soGhe) ? { ...seat, daDat: true } : seat
          ),
        }));
        return {
          ...state, rows, bookings: [...state.bookings, booking],
          isSelecting: false, selectedSeats: [], customerName: '', seatCount: '',
          message: 'Booking confirmed! Seats ' + ids.join(', ') + ' are now reserved.', isError: false,
        };
      }

      default:
        return state;
    }
  };
}
