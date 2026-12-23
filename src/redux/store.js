import { legacy_createStore as createStore } from 'redux';
import data from '../data/danhSachGhe.json';
import { createBookingReducer } from './bookingReducer.js';

const store = createStore(createBookingReducer(data));
export default store;
