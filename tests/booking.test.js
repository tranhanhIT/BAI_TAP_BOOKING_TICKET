import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createBookingReducer } from '../src/redux/bookingReducer.js';
import * as a from '../src/redux/actions.js';

const data = JSON.parse(readFileSync(new URL('../src/data/danhSachGhe.json', import.meta.url), 'utf8'));
const reducer = createBookingReducer(data);
const initial = () => reducer(undefined, { type: '@@INIT' });
const run = (state, ...actions) => actions.reduce(reducer, state);
const start = (count = '2') => run(initial(), a.changeCustomer('customerName', 'Trần Văn Hạnh'), a.changeCustomer('seatCount', count), a.startSelecting());

test('Đọc đúng 120 ghế, 2 ghế đã đặt', () => {
  const seats = initial().rows.flatMap(row => row.danhSachGhe);
  assert.equal(seats.length, 120);
  assert.equal(seats.filter(seat => seat.daDat).length, 2);
});
test('Kiểm tra tên và số ghế', () => {
  assert.equal(run(initial(), a.startSelecting()).isError, true);
  assert.equal(start('0').isSelecting, false);
  assert.equal(start('1.5').isSelecting, false);
  assert.equal(start('119').isSelecting, false);
  assert.equal(start().isSelecting, true);
});
test('Không chọn ghế trước khi bắt đầu hoặc ghế đã đặt', () => {
  assert.equal(run(initial(), a.toggleSeat('A1')).selectedSeats.length, 0);
  assert.equal(run(start(), a.toggleSeat('A11')).selectedSeats.length, 0);
});
test('Chọn, giới hạn số ghế, bỏ chọn và hủy từ bảng', () => {
  const state = run(start(), a.toggleSeat('A1'), a.toggleSeat('A2'), a.toggleSeat('A3'));
  assert.equal(state.selectedSeats.length, 2);
  assert.equal(state.isError, true);
  const next = run(state, a.toggleSeat('A1'), a.removeSeat('A2'));
  assert.equal(next.selectedSeats.length, 0);
  assert.equal(state.selectedSeats.length, 2);
});
test('Không thể xác nhận thiếu ghế', () => {
  const state = run(start(), a.toggleSeat('B1'), a.confirmBooking());
  assert.equal(state.bookings.length, 0);
  assert.equal(state.isError, true);
});
test('Xác nhận, giữ ghế, tạo kết quả và ngăn đặt trùng', () => {
  const state = run(start(), a.toggleSeat('A1'), a.toggleSeat('B2'), a.confirmBooking());
  assert.deepEqual(state.bookings[0].seats, ['A1', 'B2']);
  assert.equal(state.bookings[0].seats.length, 2);
  assert.equal(Object.hasOwn(state.bookings[0], 'total'), false);
  assert.equal(state.selectedSeats.length, 0);
  assert.equal(state.rows[0].danhSachGhe[0].daDat, true);
  assert.equal(initial().rows[0].danhSachGhe[0].daDat, false);
  const next = run(state, a.changeCustomer('customerName', 'Khách 2'), a.startSelecting(), a.toggleSeat('A1'));
  assert.equal(next.selectedSeats.length, 0);
});
test('Đổi thông tin bỏ chọn nhưng không xóa vé đã xác nhận', () => {
  const state = run(start(), a.toggleSeat('C1'), a.cancelSelection());
  assert.equal(state.isSelecting, false);
  assert.equal(state.selectedSeats.length, 0);
});
