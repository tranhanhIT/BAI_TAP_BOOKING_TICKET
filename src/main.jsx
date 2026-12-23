import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './redux/store.js';
import BookingTicket from './components/BookingTicket.jsx';
import './index.css';
import './BaiTapBookingTicket.css';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BookingTicket />
  </Provider>
);
