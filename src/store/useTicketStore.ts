import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Booking } from '../types';
import { MOCK_MOVIES, MOCK_CINEMAS } from '../data/mockData';

interface TicketState {
  tickets: Booking[];
  addTicket: (booking: Booking) => void;
  cancelTicket: (bookingId: string) => void;
  getTicketById: (bookingId: string) => Booking | undefined;
}

const INITIAL_MOCK_TICKETS: Booking[] = [
  {
    id: 'bkg-1001',
    bookingRef: 'CNM-984210',
    movie: MOCK_MOVIES[0],
    cinema: MOCK_CINEMAS[0],
    screen: MOCK_CINEMAS[0].screens[0],
    date: '2026-10-31',
    showtime: {
      id: 'st-preview-1',
      movieId: MOCK_MOVIES[0].id,
      cinemaId: MOCK_CINEMAS[0].id,
      screenId: MOCK_CINEMAS[0].screens[0].id,
      screenName: 'IMAX Laser Screen 1',
      date: '2026-10-31',
      startTime: '07:30 PM',
      period: 'Evening',
      format: 'IMAX',
      basePrice: 720,
      availableSeatsCount: 42,
    },
    seats: [
      {
        id: 'F7',
        row: 'F',
        number: 7,
        category: 'Premium',
        price: 680,
        status: 'booked',
        position3D: [0, 1.5, 0],
      },
      {
        id: 'F8',
        row: 'F',
        number: 8,
        category: 'Premium',
        price: 680,
        status: 'booked',
        position3D: [1.2, 1.5, 0],
      },
    ],
    snacks: [],
    customer: {
      fullName: 'Prabu Shankar',
      email: 'prabu@cinemagold.com',
      mobileNumber: '9876543210',
    },
    pricing: {
      subtotal: 1360,
      convenienceFee: 120,
      taxes: 266,
      discount: 0,
      total: 1746,
    },
    paymentMethod: 'upi',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    qrPayload: 'CINEMA:CNM-984210:OPPENHEIMER:F7,F8',
  },
];

export const useTicketStore = create<TicketState>()(
  persist(
    (set, get) => ({
      tickets: INITIAL_MOCK_TICKETS,

      addTicket: (booking) => {
        set((state) => ({
          tickets: [booking, ...state.tickets],
        }));
      },

      cancelTicket: (bookingId) => {
        set((state) => ({
          tickets: state.tickets.map((t) =>
            t.id === bookingId ? { ...t, status: 'cancelled' } : t
          ),
        }));
      },

      getTicketById: (bookingId) => {
        return get().tickets.find((t) => t.id === bookingId || t.bookingRef === bookingId);
      },
    }),
    {
      name: 'cinema_ticket_history_v1',
    }
  )
);
