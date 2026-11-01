import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollToTop } from './components/common/ScrollToTop';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Pages
import { HomePage } from './pages/Home';
import { MoviesPage } from './pages/Movies';
import { MovieDetailsPage } from './pages/MovieDetails';
import { ShowtimesPage } from './pages/Showtimes';
import { SeatSelectionPage } from './pages/SeatSelection';
import { CheckoutPage } from './pages/Checkout';
import { TicketPage } from './pages/Ticket';
import { MyTicketsPage } from './pages/MyTickets';
import { OffersPage } from './pages/Offers';
import { ExperiencesPage } from './pages/Experiences';
import { NotFoundPage } from './pages/NotFound';

export const App: React.FC = () => {
  const [initialLoading, setInitialLoading] = useState(true);

  return (
    <Router>
      <ErrorBoundary>
        <ScrollToTop />

        {initialLoading && (
          <LoadingScreen onComplete={() => setInitialLoading(false)} />
        )}

        <div className="relative min-h-screen bg-[#0A0A0C] text-[#F5EFE6] selection:bg-[#D4AF37] selection:text-[#0A0A0C] flex flex-col justify-between">
          <Navbar />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movies" element={<MoviesPage />} />
              <Route path="/movies/:id" element={<MovieDetailsPage />} />
              <Route path="/showtimes" element={<ShowtimesPage />} />
              <Route path="/seat-selection" element={<SeatSelectionPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/ticket/:id" element={<TicketPage />} />
              <Route path="/my-tickets" element={<MyTicketsPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/experiences" element={<ExperiencesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </ErrorBoundary>
    </Router>
  );
};

export default App;
