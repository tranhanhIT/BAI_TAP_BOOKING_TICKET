import React, { Component } from 'react';
import { connect } from 'react-redux';
import * as actions from '../redux/actions.js';
import BookingForm from './BookingForm.jsx';
import SeatMap from './SeatMap.jsx';
import BookingSummary from './BookingSummary.jsx';
import BookingHistory from './BookingHistory.jsx';

class BookingTicket extends Component {
  render() {
    const { state, changeCustomer, startSelecting, toggleSeat, cancelSelection, confirmBooking } = this.props;
    return (
      <div className="bookingMovie flex min-h-screen flex-col text-white">
        <header className="px-4 pb-2 pt-5 text-center sm:pt-6">
          <h1 className="text-2xl font-bold uppercase tracking-wider text-white drop-shadow-lg sm:text-4xl">Movie Seat Selection</h1>
        </header>
        <main className="booking-panel mx-auto flex w-[calc(100%-24px)] max-w-[820px] flex-col gap-3 rounded-xl px-3 py-3 sm:px-5">
          <BookingForm state={state} onChange={changeCustomer} onStart={startSelecting} onCancel={cancelSelection}/>
          {state.message && <p role={state.isError ? 'alert' : 'status'} className={'rounded-lg border px-3 py-2 text-sm ' + (state.isError ? 'border-red-400/50 bg-red-950/90 text-red-100' : 'border-green-400/50 bg-green-950/90 text-green-200')}>{state.message}</p>}
          <section className="min-w-0">
            <SeatMap rows={state.rows} selectedSeats={state.selectedSeats} onToggle={toggleSeat} isSelecting={state.isSelecting}/>
            <BookingSummary state={state} onConfirm={confirmBooking}/>
          </section>
          <BookingHistory bookings={state.bookings}/>
        </main>
        <footer className="mt-auto border-t border-white/10 bg-black/70 px-4 py-2 text-center sm:flex sm:items-center sm:justify-center sm:gap-4">
          <p className="font-semibold">Student: Trần Văn Hạnh</p>
          <p className="mt-1 text-xs text-slate-400 sm:mt-0">CyberSoft · ReactJS · Redux Action Creator</p>
        </footer>
      </div>
    );
  }
}

// connect đưa Redux state và các action creator vào props của component.
const mapStateToProps = state => ({ state });
export default connect(mapStateToProps, actions)(BookingTicket);
