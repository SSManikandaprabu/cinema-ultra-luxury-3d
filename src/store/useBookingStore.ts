import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  Movie,
  CinemaLocation,
  Showtime,
  Seat,
  Snack,
  SelectedSnackItem,
  PromotionalOffer,
  CustomerDetails,
  BookingPricing,
} from '../types';
import { MOCK_MOVIES, MOCK_CINEMAS, MOCK_OFFERS, generateAuditoriumSeats, getShowtimesForMovieAndDate } from '../data/mockData';

interface BookingState {
  selectedMovie: Movie | null;
  selectedCinema: CinemaLocation;
  selectedDate: string;
  selectedShowtime: Showtime | null;
  seats: Seat[];
  selectedSeats: Seat[];
  selectedSnacks: SelectedSnackItem[];
  appliedOffer: PromotionalOffer | null;
  customerDetails: CustomerDetails;
  is3DSeatView: boolean;
  
  // Actions
  setSelectedMovie: (movie: Movie) => void;
  setSelectedCinema: (cinema: CinemaLocation) => void;
  setSelectedDate: (date: string) => void;
  setSelectedShowtime: (showtime: Showtime) => void;
  toggleSeat: (seatId: string) => { success: boolean; message?: string };
  clearSeats: () => void;
  addSnack: (snack: Snack) => void;
  removeSnack: (snackId: string) => void;
  updateSnackQuantity: (snackId: string, quantity: number) => void;
  clearSnacks: () => void;
  applyOffer: (code: string) => { success: boolean; message: string };
  removeOffer: () => void;
  setCustomerDetails: (details: Partial<CustomerDetails>) => void;
  setIs3DSeatView: (val: boolean) => void;
  getPricing: () => BookingPricing;
  resetBooking: () => void;
  loadAuditorium: (screenId: string) => void;
}

const getTodayString = () => {
  const d = new Date();
  return d.toISOString().split('T')[0];
};

const initialDate = getTodayString();
const initialMovie = MOCK_MOVIES[0];
const initialCinema = MOCK_CINEMAS[0];
const initialShowtimes = getShowtimesForMovieAndDate(initialMovie.id, initialCinema.id, initialDate);

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      selectedMovie: initialMovie,
      selectedCinema: initialCinema,
      selectedDate: initialDate,
      selectedShowtime: initialShowtimes[2] || initialShowtimes[0],
      seats: generateAuditoriumSeats(
        (initialShowtimes[2] || initialShowtimes[0]).screenId,
        (initialShowtimes[2] || initialShowtimes[0]).id
      ),
      selectedSeats: [],
      selectedSnacks: [],
      appliedOffer: null,
      customerDetails: {
        fullName: '',
        email: '',
        mobileNumber: '',
      },
      is3DSeatView: true,

      setSelectedMovie: (movie) => {
        const { selectedCinema, selectedDate } = get();
        const newShowtimes = getShowtimesForMovieAndDate(movie.id, selectedCinema.id, selectedDate);
        const targetShowtime = newShowtimes[2] || newShowtimes[0] || null;
        set({
          selectedMovie: movie,
          selectedShowtime: targetShowtime,
          seats: targetShowtime ? generateAuditoriumSeats(targetShowtime.screenId, targetShowtime.id) : [],
          selectedSeats: [],
        });
      },

      setSelectedCinema: (cinema) => {
        const { selectedMovie, selectedDate } = get();
        if (!selectedMovie) return;
        const newShowtimes = getShowtimesForMovieAndDate(selectedMovie.id, cinema.id, selectedDate);
        const targetShowtime = newShowtimes[2] || newShowtimes[0] || null;
        set({
          selectedCinema: cinema,
          selectedShowtime: targetShowtime,
          seats: targetShowtime ? generateAuditoriumSeats(targetShowtime.screenId, targetShowtime.id) : [],
          selectedSeats: [],
        });
      },

      setSelectedDate: (date) => {
        const { selectedMovie, selectedCinema } = get();
        if (!selectedMovie) return;
        const newShowtimes = getShowtimesForMovieAndDate(selectedMovie.id, selectedCinema.id, date);
        const targetShowtime = newShowtimes[2] || newShowtimes[0] || null;
        set({
          selectedDate: date,
          selectedShowtime: targetShowtime,
          seats: targetShowtime ? generateAuditoriumSeats(targetShowtime.screenId, targetShowtime.id) : [],
          selectedSeats: [],
        });
      },

      setSelectedShowtime: (showtime) => {
        set({
          selectedShowtime: showtime,
          seats: generateAuditoriumSeats(showtime.screenId, showtime.id),
          selectedSeats: [],
        });
      },

      loadAuditorium: (screenId) => {
        const { selectedShowtime } = get();
        set({
          seats: generateAuditoriumSeats(screenId, selectedShowtime?.id),
          selectedSeats: [],
        });
      },

      toggleSeat: (seatId) => {
        const { seats, selectedSeats } = get();
        const targetSeat = seats.find((s) => s.id === seatId);

        if (!targetSeat) return { success: false, message: 'Seat not found' };
        if (targetSeat.status === 'booked') {
          return { success: false, message: 'This seat is already reserved' };
        }

        const isAlreadySelected = selectedSeats.some((s) => s.id === seatId);

        if (isAlreadySelected) {
          const updated = selectedSeats.filter((s) => s.id !== seatId);
          set({
            selectedSeats: updated,
            seats: seats.map((s) => (s.id === seatId ? { ...s, status: 'available' as const } : s)),
          });
          return { success: true };
        }

        if (selectedSeats.length >= 8) {
          return { success: false, message: 'Maximum 8 seats allowed per booking' };
        }

        const updated = [...selectedSeats, { ...targetSeat, status: 'selected' as const }];
        set({
          selectedSeats: updated,
          seats: seats.map((s) => (s.id === seatId ? { ...s, status: 'selected' as const } : s)),
        });
        return { success: true };
      },

      clearSeats: () => {
        const { seats } = get();
        set({
          selectedSeats: [],
          seats: seats.map((s) => (s.status === 'selected' ? { ...s, status: 'available' as const } : s)),
        });
      },

      addSnack: (snack) => {
        const { selectedSnacks } = get();
        const existing = selectedSnacks.find((item) => item.snack.id === snack.id);
        if (existing) {
          set({
            selectedSnacks: selectedSnacks.map((item) =>
              item.snack.id === snack.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({
            selectedSnacks: [...selectedSnacks, { snack, quantity: 1 }],
          });
        }
      },

      removeSnack: (snackId) => {
        const { selectedSnacks } = get();
        set({
          selectedSnacks: selectedSnacks.filter((item) => item.snack.id !== snackId),
        });
      },

      updateSnackQuantity: (snackId, quantity) => {
        const { selectedSnacks } = get();
        if (quantity <= 0) {
          set({
            selectedSnacks: selectedSnacks.filter((item) => item.snack.id !== snackId),
          });
        } else {
          set({
            selectedSnacks: selectedSnacks.map((item) =>
              item.snack.id === snackId ? { ...item, quantity } : item
            ),
          });
        }
      },

      clearSnacks: () => set({ selectedSnacks: [] }),

      applyOffer: (code) => {
        const offer = MOCK_OFFERS.find((o) => o.code.toUpperCase() === code.trim().toUpperCase());
        if (!offer) {
          return { success: false, message: 'Invalid promo voucher code' };
        }
        set({ appliedOffer: offer });
        return { success: true, message: `Applied ${offer.title} (${offer.discountPercent}% Off)` };
      },

      removeOffer: () => set({ appliedOffer: null }),

      setCustomerDetails: (details) => {
        set((state) => ({
          customerDetails: { ...state.customerDetails, ...details },
        }));
      },

      setIs3DSeatView: (val) => set({ is3DSeatView: val }),

      getPricing: () => {
        const { selectedSeats, selectedSnacks, appliedOffer } = get();
        const seatsTotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
        const snacksTotal = selectedSnacks.reduce(
          (sum, item) => sum + item.snack.price * item.quantity,
          0
        );

        const subtotal = seatsTotal + snacksTotal;
        const convenienceFee = selectedSeats.length * 60; // ₹60 per seat luxury booking fee
        const taxes = Math.round((subtotal + convenienceFee) * 0.04); // 4% GST (reduced from 18%)

        let discount = 0;
        if (appliedOffer && subtotal > 0) {
          discount = Math.min(
            Math.round((subtotal * appliedOffer.discountPercent) / 100),
            appliedOffer.maxDiscount
          );
        }

        const total = Math.max(0, subtotal + convenienceFee + taxes - discount);

        return {
          subtotal,
          convenienceFee,
          taxes,
          discount,
          total,
        };
      },

      resetBooking: () => {
        const { selectedMovie, selectedCinema, selectedDate } = get();
        set({
          selectedSeats: [],
          selectedSnacks: [],
          appliedOffer: null,
          seats: generateAuditoriumSeats(selectedCinema.screens[0].id),
          customerDetails: {
            fullName: '',
            email: '',
            mobileNumber: '',
          },
        });
      },
    }),
    {
      name: 'cinema_booking_storage',
      partialize: (state) => ({
        selectedMovie: state.selectedMovie,
        selectedCinema: state.selectedCinema,
        selectedDate: state.selectedDate,
        selectedShowtime: state.selectedShowtime,
        selectedSeats: state.selectedSeats,
        selectedSnacks: state.selectedSnacks,
        customerDetails: state.customerDetails,
        appliedOffer: state.appliedOffer,
      }),
    }
  )
);
