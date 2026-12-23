import * as types from './actionTypes.js';

// Action creator: mỗi hàm trả về một action gửi đến Redux.
export const changeCustomer = (field, value) => ({
  type: types.CHANGE_CUSTOMER, payload: { field, value },
});
export const startSelecting = () => ({ type: types.START_SELECTING });
export const toggleSeat = (seatId) => ({ type: types.TOGGLE_SEAT, payload: seatId });
export const removeSeat = (seatId) => ({ type: types.REMOVE_SEAT, payload: seatId });
export const cancelSelection = () => ({ type: types.CANCEL_SELECTION });
export const confirmBooking = () => ({ type: types.CONFIRM_BOOKING });
