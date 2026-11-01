export type MovieFormat = '2D' | '3D' | 'IMAX' | 'Dolby Atmos' | '4DX';

export interface Movie {
  id: string;
  title: string;
  tagline?: string;
  poster: string;
  backdrop: string;
  rating: number; // e.g. 9.2
  votes?: string;
  genre: string[];
  duration: string; // e.g. '2h 45m'
  language: string;
  releaseDate: string;
  description: string;
  availableFormats: MovieFormat[];
  cast: string[];
  director: string;
  trailerUrl?: string;
  featured?: boolean;
  comingSoon?: boolean;
  ageRating: 'U' | 'UA' | 'A' | 'PG-13' | 'R';
}

export interface CinemaFacility {
  name: string;
  icon: string;
}

export interface Screen {
  id: string;
  name: string;
  format: MovieFormat;
  totalSeats: number;
  cinemaId: string;
}

export interface CinemaLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  distance: string;
  screens: Screen[];
  facilities: string[];
}

export type ShowtimePeriod = 'Morning' | 'Afternoon' | 'Evening' | 'Night';

export interface Showtime {
  id: string;
  movieId: string;
  cinemaId: string;
  screenId: string;
  screenName: string;
  date: string; // YYYY-MM-DD
  startTime: string; // e.g. '07:30 PM'
  period: ShowtimePeriod;
  format: MovieFormat;
  basePrice: number;
  availableSeatsCount: number;
}

export type SeatCategory = 'Standard' | 'Premium' | 'Recliner' | 'Royal Box';
export type SeatStatus = 'available' | 'selected' | 'booked';

export interface Seat {
  id: string; // e.g. 'F-7'
  row: string; // 'A' through 'J'
  number: number;
  category: SeatCategory;
  price: number;
  status: SeatStatus;
  position3D: [number, number, number]; // [x, y, z] in 3D world coordinates
}

export interface Snack {
  id: string;
  name: string;
  category: 'Popcorn' | 'Beverages' | 'Combos' | 'Desserts' | 'Indian Gourmet';
  description: string;
  price: number;
  image: string;
  popular?: boolean;
  isVeg: boolean;
  calories?: string;
}

export interface SelectedSnackItem {
  snack: Snack;
  quantity: number;
}

export interface PromotionalOffer {
  id: string;
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  maxDiscount: number;
  validTill: string;
  terms: string;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  mobileNumber: string;
}

export type PaymentMethod = 'upi' | 'card';

export interface PaymentFormData {
  method: PaymentMethod;
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  cardHolderName?: string;
}

export interface BookingPricing {
  subtotal: number;
  convenienceFee: number;
  taxes: number;
  discount: number;
  total: number;
}

export interface Booking {
  id: string;
  bookingRef: string;
  movie: Movie;
  cinema: CinemaLocation;
  screen: Screen;
  date: string;
  showtime: Showtime;
  seats: Seat[];
  snacks: SelectedSnackItem[];
  customer: CustomerDetails;
  pricing: BookingPricing;
  paymentMethod: PaymentMethod;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
  qrPayload: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  duration: number; // in seconds
}
